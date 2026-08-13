#!/bin/bash

# PDF CV Generator Script
# Renders pdf-template.html for each language with Chromium headless and
# saves the result as a print-ready PDF in data/

set -e  # Exit on any error

PORT="${PORT:-8765}"
CHROME_BIN="${CHROME_BIN:-/usr/bin/chromium}"
SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"

cd "${SCRIPT_DIR}"

echo "🚀 Starting PDF CV generation..."

# Ensure a local server is available to render pdf-template.html (it fetches JSON data)
if ! curl -fsS -o /dev/null "http://localhost:${PORT}/pdf-template.html"; then
    echo "🌐 Starting temporary HTTP server on port ${PORT}..."
    nohup python3 -m http.server "${PORT}" > /tmp/pdf-server.log 2>&1 &
    SERVER_PID=$!
    trap "kill ${SERVER_PID} 2>/dev/null || true" EXIT
    sleep 1
fi

# Generate PDF for each language
for lang in es en; do
    output="data/CV-rafael-guzman-${lang}.pdf"
    echo "📄 Generating ${output}..."
    "${CHROME_BIN}" --headless --disable-gpu --no-sandbox \
        --no-pdf-header-footer \
        --virtual-time-budget=10000 \
        --print-to-pdf="${output}" \
        "http://localhost:${PORT}/pdf-template.html?lang=${lang}"
    if [ ! -s "${output}" ]; then
        echo "❌ PDF generation failed for ${lang}"
        exit 1
    fi
    echo "✅ ${output} generated"
done

echo "🎉 PDF CV generation complete!"
