# shots.js of every part = head.txt + body.js
cd "$(dirname "$0")"; for p in [0-9]*/; do [ -f "$p/body.js" ] && { cat head.txt "$p/body.js"; echo 'return done()};'; } > "$p/shots.js"; done
