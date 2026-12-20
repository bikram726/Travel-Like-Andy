(function () {
  "use strict";

  var WEB3FORMS_Endpoint = "https://api.web3forms.com/submit";
  var WEB3FORMS_PUBLIC_KEY = "";
  var isLocalServer = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  var canSubmit = isLocalServer || (location.protocol === "https:" && WEB3FORMS_PUBLIC_KEY);
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 1. Hydrate spam-protected business email links (never expose raw mailto: in static HTML)
  document.querySelectorAll(".js-protected-email").forEach(function (el) {
    var u = el.getAttribute("data-u");
    var d = el.getAttribute("data-d");
    if (!u || !d) return;
    var addr = u + "@" + d;
    el.setAttribute("href", "mailto:" + addr);
    if ((el.textContent || "").indexOf("[at]") !== -1) {
      el.textContent = addr;
    }
  });

  function renderBanner(box, leadText, detailText, isError) {
    if (!box) return;
    box.hidden = false;
    box.style.borderLeftColor = isError ? "#A63820" : "#075E68";
    box.textContent = "";
    var wrap = document.createElement("div");
    var strong = document.createElement("strong");
    strong.textContent = leadText;
    wrap.appendChild(strong);
    if (detailText) {
      wrap.appendChild(document.createTextNode(" " + detailText));
    }
    box.appendChild(wrap);
  }

  function deliverInquiry(payload, onSuccess, onFallback) {
    var endpoint = isLocalServer ? "/api/inquiry" : WEB3FORMS_Endpoint;
    var reqBody = Object.assign({}, payload);
    var form = payload.form_kind === "group_priority" ? groupForm : tripForm;
    var widget = payload.form_kind !== "advisor_access_request" && form.querySelector(".h-captcha, .cf-turnstile");
    if (widget) {
      var field = widget.classList.contains("h-captcha") ? "h-captcha-response" : "cf-turnstile-response";
      var token = form.elements.namedItem(field);
      if (!token || !token.value) {
        form.querySelector('button[type="submit"]').disabled = false;
        renderBanner(form === tripForm ? tripFeedback : groupFeedback, "Please complete the spam check.", "", true);
        return;
      }
      reqBody[field] = token.value;
    }
    if (!isLocalServer) {
      reqBody.access_key = WEB3FORMS_PUBLIC_KEY;
    }
    var controller = new AbortController();
    var timeout = setTimeout(function () { controller.abort(); }, 15000);
    fetch(endpoint, {
      signal: controller.signal,
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(reqBody)
    })
      .then(function (r) {
        return r.json().then(function (j) { return { ok: r.ok, json: j }; });
      })
      .then(function (res) {
        if (res.ok && res.json && res.json.success) {
          onSuccess();
        } else {
          onFallback();
        }
      })
      .catch(onFallback)
      .finally(function () { clearTimeout(timeout); });
  }

  function copyWithFallback(text, btn, container) {
    function markCopied() {
      btn.textContent = "Copied to Clipboard ✓";
    }
    function showManualBox() {
      var existing = container.querySelector("textarea[data-copy-fallback]");
      if (!existing) {
        existing = document.createElement("textarea");
        existing.setAttribute("data-copy-fallback", "true");
        existing.readOnly = true;
        existing.rows = 6;
        existing.style.width = "100%";
        existing.style.marginTop = "12px";
        existing.value = text;
        container.appendChild(existing);
      }
      existing.focus();
      existing.select();
      btn.textContent = "Select & Copy Below";
    }
    function legacyCopy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) {
          markCopied();
          return;
        }
      } catch (_err) { /* fall through */ }
      showManualBox();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(legacyCopy);
    } else {
      legacyCopy();
    }
  }

  // 2. Plan My Trip Form (#tla-trip-form)
  var tripForm = document.getElementById("tla-trip-form");
  var tripFeedback = document.getElementById("tla-form-feedback");
  if (canSubmit && tripForm && tripFeedback) {
    var DRAFT_KEY = "tla_trip_inquiry_draft_v1";
    var fields = ["destination", "travelers", "travel_type"];

    function setAccommodationStyle(val) {
      tripForm.querySelectorAll('input[name="accommodation_style"]').forEach(function (r) {
        r.checked = r.value === val;
      });
    }

    function saveDraft() {
      try {
        var data = {};
        fields.forEach(function (k) {
          var el = tripForm.elements.namedItem(k);
          if (el) data[k] = el.value;
        });
        var checked = tripForm.querySelector('input[name="accommodation_style"]:checked');
        if (checked) data.accommodation_style = checked.value;
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data));
      } catch (_e) { /* ignore */ }
    }

    try {
      var saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "{}");
      fields.forEach(function (k) {
        var el = tripForm.elements.namedItem(k);
        if (el && saved[k] && !el.value) el.value = saved[k];
      });
      if (saved.accommodation_style) setAccommodationStyle(saved.accommodation_style);
    } catch (_e) { /* ignore */ }

    try {
      var params = new URLSearchParams(window.location.search);
      var destParam = (params.get("destination") || "").trim().slice(0, 200);
      var topicParam = (params.get("topic") || "").trim().slice(0, 180);
      var hotelParam = (params.get("hotel") || params.get("property") || "").trim().slice(0, 160);
      var didPrefill = false;

      if (destParam && tripForm.elements.namedItem("destination")) {
        tripForm.elements.namedItem("destination").value = destParam;
        didPrefill = true;
      }
      if (topicParam && tripForm.elements.namedItem("travel_type")) {
        var sel = tripForm.elements.namedItem("travel_type");
        var t = topicParam.toLowerCase();
        var targetType = "";
        var preserveTopicNote = false;

        if (t.indexOf("priority") !== -1 || t.indexOf("group") !== -1 || t.indexOf("withai") !== -1 || t.indexOf("collection") !== -1 || t.indexOf("hosted") !== -1) {
          targetType = "Hosted or Private Group Journey";
          preserveTopicNote = true;
        } else if (t.indexOf("hotel") !== -1 || t.indexOf("stay edit") !== -1) {
          targetType = "Hotel / Stay Edit Inquiry";
        } else if (t.indexOf("ultra-luxe") !== -1 || t.indexOf("ultra luxe") !== -1) {
          targetType = "Ultra-Luxe Travel";
          setAccommodationStyle("Ultra-luxe");
        } else if (t.indexOf("luxury") !== -1) {
          targetType = "Luxury Travel";
          setAccommodationStyle("Luxury");
        } else if (t.indexOf("mid-range") !== -1 || t.indexOf("mid range") !== -1) {
          targetType = "Custom Vacation";
          setAccommodationStyle("Mid-range");
        } else if (t.indexOf("honeymoon") !== -1 || t.indexOf("romantic") !== -1) {
          targetType = "Honeymoon or Romantic Escape";
        } else if (t.indexOf("family") !== -1 || t.indexOf("multigenerational") !== -1) {
          targetType = "Family or Multigenerational";
        } else if (t.indexOf("custom") !== -1) {
          targetType = "Custom Vacation";
        } else {
          targetType = "Custom Vacation";
          preserveTopicNote = true;
        }

        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].value === targetType) {
            sel.selectedIndex = i;
            break;
          }
        }
        if (preserveTopicNote && !hotelParam && tripForm.elements.namedItem("occasion")) {
          tripForm.elements.namedItem("occasion").value = topicParam;
        }
        didPrefill = true;
      }
      if (hotelParam && tripForm.elements.namedItem("occasion")) {
        tripForm.elements.namedItem("occasion").value = ("Interested in " + hotelParam + (topicParam ? " (" + topicParam + ")" : "")).slice(0, 180);
        if (!topicParam && tripForm.elements.namedItem("travel_type")) {
          tripForm.elements.namedItem("travel_type").value = "Hotel / Stay Edit Inquiry";
        }
        didPrefill = true;
      }
      if (didPrefill) saveDraft();
    } catch (_e) { /* ignore */ }

    tripForm.addEventListener("input", function (ev) {
      if (ev.target && ev.target.hasAttribute && ev.target.hasAttribute("aria-invalid")) {
        ev.target.removeAttribute("aria-invalid");
      }
      saveDraft();
    });
    tripForm.addEventListener("change", saveDraft);

    tripForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (tripForm.querySelector('button[type="submit"]:disabled')) return;
      var hp = tripForm.elements.namedItem("company_url");
      var bot = tripForm.elements.namedItem("botcheck");
      if ((hp && hp.value) || (bot && bot.checked)) return;

      ["name", "email", "destination", "message"].forEach(function (k) {
        var el = tripForm.elements.namedItem(k);
        if (el) el.removeAttribute("aria-invalid");
      });

      var nameEl = tripForm.elements.namedItem("name");
      var emailEl = tripForm.elements.namedItem("email");
      var destEl = tripForm.elements.namedItem("destination");
      var notesEl = tripForm.elements.namedItem("message");

      var name = (nameEl.value || "").trim();
      var email = (emailEl.value || "").trim();
      var dest = (destEl.value || "").trim();
      var notes = (notesEl.value || "").trim();

      if (!name) {
        nameEl.setAttribute("aria-invalid", "true");
        nameEl.focus();
        renderBanner(tripFeedback, "Please enter your name", "so Andy knows how to address you.", true);
        return;
      }
      if (!emailEl.validity.valid || !EMAIL_RE.test(email)) {
        emailEl.setAttribute("aria-invalid", "true");
        emailEl.focus();
        renderBanner(tripFeedback, "Please enter a valid email address", "so Andy can reply personally.", true);
        return;
      }
      if (!dest) {
        destEl.setAttribute("aria-invalid", "true");
        destEl.focus();
        renderBanner(tripFeedback, "Please share a destination or region", "(even 'open to ideas' works!).", true);
        return;
      }
      if (!notes) {
        notesEl.setAttribute("aria-invalid", "true");
        notesEl.focus();
        renderBanner(tripFeedback, "Please add a short note", "about what you are dreaming of for this trip.", true);
        return;
      }

      var styleEl = tripForm.querySelector('input[name="accommodation_style"]:checked');
      var styleVal = styleEl ? styleEl.value : "Luxury";
      var referral = tripForm.elements.namedItem("referred_by");
      var referredBy = referral ? referral.value.trim().slice(0, 120) : "";
      var lines = [
        "Name: " + name,
        "Email: " + email,
        "Phone/WhatsApp: " + ((tripForm.elements.namedItem("phone").value || "").trim() || "Not provided"),
        "Destination(s): " + dest,
        "Referred by: " + (referredBy || "Not provided"),
        "Dates / Flexibility: " + ((tripForm.elements.namedItem("dates").value || "").trim() || "Flexible"),
        "Travelers: " + ((tripForm.elements.namedItem("travelers").value || "").trim() || "Not specified"),
        "Travel Type: " + tripForm.elements.namedItem("travel_type").value,
        "Accommodation Style: " + styleVal,
        "Budget Range: " + (tripForm.elements.namedItem("budget_range").value || "Discuss with Andy"),
        "Occasion / Hotel Interest: " + ((tripForm.elements.namedItem("occasion").value || "").trim() || "None noted"),
        "",
        "Trip Notes:",
        notes
      ];
      var bodyText = lines.join("\n");
      var subject = "Trip Planning Inquiry — " + dest + " (" + name + ")";
      var submitBtn = tripForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      renderBanner(tripFeedback, "Sending your Trip Brief to Andy…", "", false);

      deliverInquiry(
        {
          form_kind: "trip_inquiry",
          subject: subject,
          from_name: "Travel Like Andy Website",
          name: name,
          email: email,
          phone: (tripForm.elements.namedItem("phone").value || "").trim(),
          destination: dest,
          referred_by: referredBy,
          dates: (tripForm.elements.namedItem("dates").value || "").trim(),
          travelers: (tripForm.elements.namedItem("travelers").value || "").trim(),
          travel_type: tripForm.elements.namedItem("travel_type").value,
          accommodation_style: styleVal,
          budget_range: tripForm.elements.namedItem("budget_range").value || "Discuss with Andy",
          occasion: (tripForm.elements.namedItem("occasion").value || "").trim(),
          message: notes
        },
        function () {
          if (submitBtn) submitBtn.disabled = false;
          try { sessionStorage.removeItem(DRAFT_KEY); } catch (_e) {}
          tripForm.reset();
          tripFeedback.hidden = false;
          tripFeedback.style.borderLeftColor = "#075E68";
          tripFeedback.textContent = "";
          var h = document.createElement("strong");
          h.textContent = "Thank you — your Trip Brief has been received.";
          var p = document.createElement("p");
          p.style.margin = "8px 0 10px";
          p.textContent = "Andy reads every inquiry personally and will reply from his travel desk.";
          var copyBtn = document.createElement("button");
          copyBtn.type = "button";
          copyBtn.className = "btn btn--outline";
          copyBtn.textContent = "Copy Trip Brief for Your Records";
          copyBtn.addEventListener("click", function () {
            copyWithFallback(bodyText, copyBtn, tripFeedback);
          });
          tripFeedback.appendChild(h);
          tripFeedback.appendChild(p);
          tripFeedback.appendChild(copyBtn);
        },
        function () {
          if (submitBtn) submitBtn.disabled = false;
          var mailAddr = "andy" + "@" + "travellikeandy.com";
          var mailto = "mailto:" + mailAddr;
          tripFeedback.hidden = false;
          tripFeedback.style.borderLeftColor = "#075E68";
          tripFeedback.textContent = "";
          var heading = document.createElement("strong");
          heading.textContent = "Delivery could not be confirmed.";
          var desc = document.createElement("p");
          desc.style.margin = "8px 0 12px";
          desc.textContent = "Try again, or copy your brief and paste it into an email to Andy.";
          var actions = document.createElement("div");
          actions.className = "btn-row";
          actions.style.marginTop = "10px";
          var mailLink = document.createElement("a");
          mailLink.className = "btn btn--primary";
          mailLink.href = mailto;
          mailLink.textContent = "Open Email to Andy →";
          var copyBtn = document.createElement("button");
          copyBtn.type = "button";
          copyBtn.className = "btn btn--outline";
          copyBtn.textContent = "Copy Trip Brief";
          copyBtn.addEventListener("click", function () {
            copyWithFallback(bodyText, copyBtn, tripFeedback);
          });
          actions.appendChild(mailLink);
          actions.appendChild(copyBtn);
          tripFeedback.appendChild(heading);
          tripFeedback.appendChild(desc);
          tripFeedback.appendChild(actions);
        }
      );
    });
    tripForm.style.removeProperty("display");
    if (tripForm.previousElementSibling?.hasAttribute("data-inquiry-fallback")) tripForm.previousElementSibling.hidden = true;
  }

  // 3. Group Travel Priority List Form (#tla-group-priority-form)
  var groupForm = document.getElementById("tla-group-priority-form");
  var groupFeedback = document.getElementById("tla-group-feedback");
  if (canSubmit && groupForm && groupFeedback) {
    groupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (groupForm.querySelector('button[type="submit"]:disabled')) return;
      var hp = groupForm.elements.namedItem("company_url");
      var bot = groupForm.elements.namedItem("botcheck");
      if ((hp && hp.value) || (bot && bot.checked)) return;
      var nameEl = groupForm.elements.namedItem("name");
      var emailEl = groupForm.elements.namedItem("email");
      var msgEl = groupForm.elements.namedItem("message");
      nameEl.removeAttribute("aria-invalid");
      emailEl.removeAttribute("aria-invalid");

      var name = (nameEl.value || "").trim();
      var email = (emailEl.value || "").trim();
      var msg = (msgEl.value || "").trim();
      if (!name) {
        nameEl.setAttribute("aria-invalid", "true");
        nameEl.focus();
        renderBanner(groupFeedback, "Please enter your name", "to join the Group Travel priority list.", true);
        return;
      }
      if (!emailEl.validity.valid || !EMAIL_RE.test(email)) {
        emailEl.setAttribute("aria-invalid", "true");
        emailEl.focus();
        renderBanner(groupFeedback, "Please enter a valid email address", "so Andy can reach you personally.", true);
        return;
      }
      var btn = groupForm.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      renderBanner(groupFeedback, "Adding you to Andy's Group Travel priority list…", "", false);

      deliverInquiry(
        {
          form_kind: "group_priority",
          subject: "Group Travel Priority List — " + name,
          from_name: "Travel Like Andy — Group Travel",
          name: name,
          email: email,
          message: msg || "Priority list signup for upcoming hosted departures."
        },
        function () {
          if (btn) btn.disabled = false;
          groupForm.reset();
          renderBanner(groupFeedback, "You're on the priority list.", "Andy will reach out personally as hosted departures and group allocations open.", false);
        },
        function () {
          if (btn) btn.disabled = false;
          renderBanner(groupFeedback, "Could not confirm online delivery.", "Please use our main Plan My Trip form or WhatsApp +1 442-234-8624 so Andy receives your note.", true);
        }
      );
    });
    groupForm.style.removeProperty("display");
    if (groupForm.previousElementSibling?.hasAttribute("data-inquiry-fallback")) groupForm.previousElementSibling.hidden = true;
  }

  // 4. Travel Advisor Access Request Form (#tla-advisor-request-form)
  var advForm = document.getElementById("tla-advisor-request-form");
  var advFeedback = document.getElementById("tla-advisor-feedback");
  if (canSubmit && advForm && advFeedback) {
    advForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (advForm.querySelector('button[type="submit"]:disabled')) return;
      var hp = advForm.elements.namedItem("company_url");
      if (hp && hp.value) return;
      var nameEl = advForm.elements.namedItem("name");
      var agencyEl = advForm.elements.namedItem("agency");
      var emailEl = advForm.elements.namedItem("email");
      var msgEl = advForm.elements.namedItem("message");
      [nameEl, agencyEl, emailEl].forEach(function (el) { el.removeAttribute("aria-invalid"); });

      var name = (nameEl.value || "").trim();
      var agency = (agencyEl.value || "").trim();
      var email = (emailEl.value || "").trim();
      var msg = (msgEl.value || "").trim();

      if (!name) {
        nameEl.setAttribute("aria-invalid", "true");
        nameEl.focus();
        renderBanner(advFeedback, "Please enter your name.", "", true);
        return;
      }
      if (!agency) {
        agencyEl.setAttribute("aria-invalid", "true");
        agencyEl.focus();
        renderBanner(advFeedback, "Please share your travel agency or company name.", "", true);
        return;
      }
      if (!emailEl.validity.valid || !EMAIL_RE.test(email)) {
        emailEl.setAttribute("aria-invalid", "true");
        emailEl.focus();
        renderBanner(advFeedback, "Please enter a valid professional agency email.", "", true);
        return;
      }

      var btn = advForm.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      renderBanner(advFeedback, "Sending your advisor access request to Andy…", "", false);

      deliverInquiry(
        {
          form_kind: "advisor_access_request",
          subject: "Travel Advisor Resources Access Request — " + name + " (" + agency + ")",
          from_name: "Travel Like Andy — Advisor Desk",
          name: name,
          agency: agency,
          email: email,
          message: msg || "Requesting access to Travel Advisor Resources."
        },
        function () {
          if (btn) btn.disabled = false;
          advForm.reset();
          renderBanner(
            advFeedback,
            "Access request sent to Andy.",
            "Andy reviews each request personally. If approved, he will send access instructions to your verified agency email.",
            false
          );
        },
        function () {
          if (btn) btn.disabled = false;
          renderBanner(
            advFeedback,
            "Could not confirm online delivery right now.",
            "Please try again in a moment or reach Andy on WhatsApp (+1 442-234-8624) with your agency email.",
            true
          );
        }
      );
    });
    advForm.style.removeProperty("display");
    if (advForm.previousElementSibling?.hasAttribute("data-inquiry-fallback")) advForm.previousElementSibling.hidden = true;

  }

  // 5. Travel Book Category Filter & Accessible Full-Screen Lightbox
  var tbGrid = document.getElementById("tla-travel-book-grid");
  var lb = document.getElementById("tla-tb-lightbox");
  if (tbGrid && lb) {
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll("[data-tb-filter]"));
    var cards = Array.prototype.slice.call(tbGrid.querySelectorAll(".tb-card"));
    var lbImg = document.getElementById("tla-tb-lb-img");
    var lbLoc = document.getElementById("tla-tb-lb-loc");
    var lbTitle = document.getElementById("tla-tb-lb-title");
    var lbCap = document.getElementById("tla-tb-lb-cap");
    var lbPlan = document.getElementById("tla-tb-plan");
    var prevBtn = document.getElementById("tla-tb-prev");
    var nextBtn = document.getElementById("tla-tb-next");
    var closeBtn = document.getElementById("tla-tb-close");
    var activeCards = cards.slice();
    var currentIdx = 0;
    var lastTrigger = null;

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-tb-filter");
        filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        activeCards = [];
        cards.forEach(function (c) {
          var match = cat === "all" || c.getAttribute("data-tb-cat") === cat;
          c.hidden = !match;
          if (match) activeCards.push(c);
        });
      });
    });

    function showSlide(pos) {
      if (!activeCards.length) return;
      currentIdx = (pos + activeCards.length) % activeCards.length;
      var cardBtn = activeCards[currentIdx].querySelector(".tb-card__btn");
      var imgEl = cardBtn.querySelector("img");
      lbImg.src = imgEl.getAttribute("src");
      lbImg.alt = imgEl.getAttribute("alt") || "";
      lbLoc.textContent = cardBtn.getAttribute("data-tb-loc") || "";
      lbTitle.textContent = cardBtn.getAttribute("data-tb-title") || "";
      lbCap.textContent = cardBtn.getAttribute("data-tb-cap") || "";
      var dest = cardBtn.getAttribute("data-tb-dest-name") || "";
      lbPlan.setAttribute("href", dest ? "/contact/?destination=" + encodeURIComponent(dest) : "/contact/");
    }

    cards.forEach(function (card) {
      var btn = card.querySelector(".tb-card__btn");
      btn.addEventListener("click", function () {
        var idxInActive = activeCards.indexOf(card);
        if (idxInActive === -1) return;
        lastTrigger = btn;
        showSlide(idxInActive);
        lb.hidden = false;
        closeBtn.focus();
      });
    });

    function closeLb() {
      lb.hidden = true;
      if (lastTrigger) lastTrigger.focus();
    }

    prevBtn.addEventListener("click", function () { showSlide(currentIdx - 1); });
    nextBtn.addEventListener("click", function () { showSlide(currentIdx + 1); });
    closeBtn.addEventListener("click", closeLb);
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb) closeLb();
    });
    document.addEventListener("keydown", function (ev) {
      if (lb.hidden) return;
      if (ev.key === "Escape") closeLb();
      else if (ev.key === "ArrowLeft") showSlide(currentIdx - 1);
      else if (ev.key === "ArrowRight") showSlide(currentIdx + 1);
      else if (ev.key === "Tab") {
        // Keep keyboard focus inside the modal dialog
        var focusables = Array.prototype.slice.call(lb.querySelectorAll("a[href], button:not([disabled])"));
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
        else if (!lb.contains(document.activeElement)) { ev.preventDefault(); first.focus(); }
      }
    });
  }
})();
