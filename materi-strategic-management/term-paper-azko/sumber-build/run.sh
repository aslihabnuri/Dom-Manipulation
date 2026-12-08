#!/bin/bash
set -e
cd "$(dirname "$0")"
SOFFICE="python3 /mnt/skills/public/docx/scripts/office/soffice.py"
rm -f pages.json; node build.js >/dev/null; zip -d paper.docx '*/' >/dev/null 2>&1 || true
$SOFFICE --headless --convert-to pdf --outdir . paper.docx >/dev/null 2>&1
python3 -I pages.py paper.pdf heads.json >/dev/null
node build.js; zip -d paper.docx '*/' >/dev/null 2>&1 || true
$SOFFICE --headless --convert-to pdf --outdir . paper.docx >/dev/null 2>&1
python3 -I pages.py paper.pdf heads.json
