#!/bin/sh
# Linux: serves this folder on http://localhost:8080 so YouTube players work inline.
cd "$(dirname "$0")"
( sleep 1; xdg-open "http://localhost:8080/" >/dev/null 2>&1 ) &
python3 -m http.server 8080
