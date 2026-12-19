# Website review

Use the reviewed files in pages/ as the source of truth. Each page is one complete Squarespace 7.1 HTML Code Block. The previous prototype templates and local authentication tools are outside the release path.

Run from the repository root with Python 3.10+, Beautiful Soup, Node and Chrome with Playwright. Set PLAYWRIGHT_PATH to an existing Playwright package path if module lookup needs it.

```powershell
python replacement/check.py
node scripts/check_inquiries.cjs
python replacement/serve.py
python replacement/export_squarespace.py --output "$env:TEMP/andy-review-new" home about
```

The loopback review at http://127.0.0.1:8091 includes unpublished pages, simulates delivery and discards form data. Use synthetic data. Exports require a new directory and explicit block names. Keep this review off public hosting. The canonical form handler in inquiry.js must match all three embedded copies. Routing is blank in Git. Use the private release candidates only after recipient verification.

See [release instructions](../docs/WEBSITE/SQUARESPACE_DEPLOYMENT.md). Never upload the repository, dist, historical archives or private originals.
