const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright"),
  fs = require("fs"),
  a = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const name of ["contact", "advisor-resources", "groups"]) {
      const file = "pages/" + name + ".html";
      let block = fs.readFileSync(file, "utf8"),
        calls = 0,
        mode = "reject";
      const page = await b.newPage({ reducedMotion: "reduce" });
      page.setDefaultTimeout(7500);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.route("**/*", async (r) => {
        if (r.request().resourceType() === "document")
          return r.fulfill({
            contentType: "text/html",
            body: '<!doctype html><body style="margin:0">' + block,
          });
        if (!r.request().url().endsWith("/api/inquiry")) return r.abort();
        calls++;
        a.equal(r.request().method(), "POST");
        a.ok(!r.request().postDataJSON().access_key);
        if (name === "contact")
          a.equal(r.request().postDataJSON().referred_by, "Test referral");
        if (mode === "timeout") return;
        await new Promise((done) => setTimeout(done, 100));
        await r.fulfill({ json: { success: mode === "ok" } });
      });
      const url =
        "http://localhost/" +
        name +
        "?topic=Hotel&destination=Chiang%20Mai&property=Eastin%20Tan";
      await page.goto(url);
      const f = page.locator("form").first(),
        find = (k) => f.locator('[name="' + k + '"]');
      a.ok(await f.isVisible());
      a.equal(await f.getAttribute("method"), "post");
      if (name === "contact") {
        a.equal(await find("destination").inputValue(), "Chiang Mai");
        await find("referred_by").fill("Test referral");
        a.match(await find("occasion").inputValue(), /Eastin Tan/);
      }
      const submit = () => f.evaluate((el) => el.requestSubmit());
      await submit();
      a.equal(calls, 0);
      await find("name").fill("Synthetic Tester");
      await find("email").fill("oops@abc");
      if (name === "advisor-resources")
        await find("agency").fill("Test Travel");
      await find("message").fill("Test only");
      await submit();
      a.equal(calls, 0);
      a.equal(await find("email").getAttribute("aria-invalid"), "true");
      await find("email").fill("test@example.invalid");
      for (mode of ["reject", "timeout", "ok"]) {
        let count = calls;
        if (mode === "timeout")
          await page.evaluate(() => {
            let orig = setTimeout;
            window.setTimeout = (fn, n) => orig(fn, n === 15000 ? 200 : n);
          });
        await f.evaluate((el) => {
          el.requestSubmit();
          el.requestSubmit();
        });
        await f.locator("button[type=submit]:enabled").waitFor();
        a.equal(calls, count + 1);
        a.equal(
          await find("name").inputValue(),
          mode === "ok" ? "" : "Synthetic Tester",
        );
        if (name === "contact" && mode !== "ok")
          a.deepEqual(
            await page.evaluate(() =>
              Object.keys(
                JSON.parse(sessionStorage.getItem("tla_trip_inquiry_draft_v1")),
              ).filter((k) =>
                [
                  "name",
                  "email",
                  "phone",
                  "message",
                  "occasion",
                  "dates",
                  "budget_range",
                  "referred_by",
                ].includes(k),
              ),
            ),
            [],
          );
        if (name === "contact")
          a.equal(
            await page.evaluate(
              () => !!sessionStorage.getItem("tla_trip_inquiry_draft_v1"),
            ),
            mode !== "ok",
          );
        a.equal(page.url(), url);
      }
      console.log(name, "PASS", await f.locator("[role=status]").innerText());
      block = block.replace(/<script>[\s\S]*?<\/script>/g, "");
      await page.reload();
      a.ok(await f.isHidden());
      a.ok(await page.locator("[data-inquiry-fallback]").first().isVisible());
      a.deepEqual(errors, []);
    }
  } finally {
    await b.close();
  }
})();
