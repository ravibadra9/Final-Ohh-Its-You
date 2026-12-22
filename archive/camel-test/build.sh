export CHX=$(ls -d "$LOCALAPPDATA"/ms-playwright/chromium-1223/*/chrome.exe); python -I tools/timing.py; python -I tools/mix.py vo/mom_final.wav & rm -rf fr
for r in "0 288" "288 576" "576 864"; do set -- $r; W=$RW python tools/shoot.py r3 seq fr $1 $2 30 | grep -v 404 & done; wait
