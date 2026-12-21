from __future__ import annotations

import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
import shutil
import subprocess
import tempfile


ROOT = Path(__file__).resolve().parents[1]
PAGES = ROOT / "pages"


class AdvisorMarkupParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.form: dict[str, str] | None = None
        self.fields: dict[str, dict[str, str | bool]] = {}
        self.links: list[tuple[str, str]] = []
        self._active_form = False
        self._active_link: dict[str, str] | None = None
        self._link_text: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key: value or "" for key, value in attrs}
        if tag == "form" and values.get("id") == "tla-advisor-request-form":
            self.form = values
            self._active_form = True
        elif self._active_form and tag in {"input", "textarea"}:
            name = values.get("name")
            if name:
                self.fields[name] = {
                    "type": values.get("type", "textarea" if tag == "textarea" else "text"),
                    "required": "required" in values,
                    "maxlength": values.get("maxlength", ""),
                }
        if tag == "a":
            self._active_link = values
            self._link_text = []

    def handle_data(self, data: str) -> None:
        if self._active_link is not None:
            self._link_text.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "form" and self._active_form:
            self._active_form = False
        elif tag == "a" and self._active_link is not None:
            self.links.append((self._active_link.get("href", ""), " ".join(self._link_text).strip()))
            self._active_link = None
            self._link_text = []


class Phase6AdvisorRequestTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.advisor = (PAGES / "advisor-resources.html").read_text(encoding="utf-8")
        cls.contact = (PAGES / "contact.html").read_text(encoding="utf-8")
        cls.collections = (PAGES / "collections.html").read_text(encoding="utf-8")
        cls.parser = AdvisorMarkupParser()
        cls.parser.feed(cls.advisor)

    def test_single_public_request_form_has_expected_fields(self) -> None:
        self.assertIsNotNone(self.parser.form)
        self.assertEqual(self.parser.form.get("method", "").lower(), "post")
        self.assertEqual(self.parser.form.get("aria-describedby"), "adv-form-notice")
        self.assertEqual(
            set(self.parser.fields),
            {"name", "email", "agency", "message", "company_url"},
        )
        for name in ("name", "email", "agency"):
            self.assertTrue(self.parser.fields[name]["required"], name)
        self.assertEqual(self.parser.fields["email"]["type"], "email")

    def test_fields_have_bounded_lengths_and_optional_message(self) -> None:
        self.assertEqual(self.parser.fields["name"]["maxlength"], "120")
        self.assertEqual(self.parser.fields["email"]["maxlength"], "254")
        self.assertEqual(self.parser.fields["agency"]["maxlength"], "160")
        self.assertEqual(self.parser.fields["message"]["maxlength"], "1500")
        self.assertFalse(self.parser.fields["message"]["required"])

    def test_contact_and_stay_edits_link_to_the_single_request_route(self) -> None:
        self.assertRegex(self.contact, r'href="/advisor-resources"')
        self.assertIn("request advisor access", self.contact.lower())
        self.assertRegex(self.collections, r'href="/advisor-resources"')
        self.assertIn("request advisor access", self.collections.lower())

    def test_provider_key_is_not_committed_and_fallback_is_safe(self) -> None:
        self.assertRegex(self.advisor, r'WEB3FORMS_PUBLIC_KEY\s*=\s*""')
        self.assertIn("data-inquiry-fallback", self.advisor)
        self.assertIn("canSubmit", self.advisor)
        self.assertIn('form.style.removeProperty("display")', self.advisor)

    def test_submission_has_duplicate_guard_timeout_and_provider_ack_check(self) -> None:
        self.assertIn("if (sending) return;", self.advisor)
        self.assertIn("new AbortController()", self.advisor)
        self.assertIn("}, 20000);", self.advisor)
        self.assertIn("result.json.success !== true", self.advisor)
        self.assertIn('feedback.textContent = message;', self.advisor)

    def test_public_request_page_contains_no_private_portal_or_document_links(self) -> None:
        self.assertNotIn("/advisor-portal", self.advisor)
        self.assertNotRegex(self.advisor.lower(), r'href\s*=\s*["\'][^"\']+\.pdf')

    @unittest.skipUnless(shutil.which("node"), "Node.js is not installed; skipping inline JavaScript syntax check")
    def test_inline_javascript_syntax(self) -> None:
        scripts = re.findall(r"<script>(.*?)</script>", self.advisor, flags=re.DOTALL | re.IGNORECASE)
        self.assertTrue(scripts, "Expected advisor request handler script")
        with tempfile.TemporaryDirectory() as temp_dir:
            for index, script in enumerate(scripts):
                path = Path(temp_dir) / f"advisor-{index}.js"
                path.write_text(script, encoding="utf-8")
                result = subprocess.run(
                    ["node", "--check", str(path)],
                    capture_output=True,
                    text=True,
                    check=False,
                )
                self.assertEqual(result.returncode, 0, result.stderr)


if __name__ == "__main__":
    unittest.main()