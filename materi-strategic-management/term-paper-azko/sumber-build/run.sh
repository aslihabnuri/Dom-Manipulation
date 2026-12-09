#!/bin/bash
set -e
cd "$(dirname "$0")"
SOFFICE="python3 /root/.claude/skills/synced/0f12c78a-926d-4b51-9e68-f303c68021c1_9fd21c38-23ac-4765-9638-faacc7a00ab4/docx/scripts/office/soffice.py"
rm -f pages.json; node build.js >/dev/null; zip -d paper.docx '*/' >/dev/null 2>&1 || true
$SOFFICE --headless --convert-to pdf --outdir . paper.docx >/dev/null 2>&1
python3 -I pages.py paper.pdf heads.json >/dev/null
node build.js; zip -d paper.docx '*/' >/dev/null 2>&1 || true
$SOFFICE --headless --convert-to pdf --outdir . paper.docx >/dev/null 2>&1
python3 -I pages.py paper.pdf heads.json
