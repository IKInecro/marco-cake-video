#!/bin/sh
set -e
cd "$(dirname "$0")/.."
npx --yes tailwindcss@3.4.17 -c tailwind.config.cjs -i src/tailwind.css -o css/tailwind.css --minify
