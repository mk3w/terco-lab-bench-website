#!/bin/sh
# Run before every commit. Browsers keep a file for 10 minutes or more; a new ?v= makes them load the changed one at once.
cd "$(dirname "$0")" || exit 1
for f in style.css release.js bench.js main.js data.js lab.js; do
  v=$(sha256sum "$f" | cut -c1-8)
  sed -i -E "s/\"$f(\?v=[0-9a-f]+)?\"/\"$f?v=$v\"/" index.html lab.html
done
