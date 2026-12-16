#!/bin/bash
# Double-click this file to preview your website on your Mac.
# It starts a small local web server and opens the site in your browser.
# Close this window (or press Ctrl+C) to stop it.
cd "$(dirname "$0")"
PORT=8000
while lsof -i :$PORT >/dev/null 2>&1; do PORT=$((PORT+1)); done
echo "Previewing your site at http://localhost:$PORT"
echo "Leave this window open while you look. Close it when you're done."
(sleep 1 && open "http://localhost:$PORT") &
python3 -m http.server $PORT
