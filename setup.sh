#!/usr/bin/env bash
# Linux and Mac setup. Run it inside the downloaded project:  bash setup.sh
# Safe to run again. Everything Python goes into .venv, nothing is changed outside the project except missing system programs.
set -euo pipefail
cd "$(dirname "$0")"
if [ "$(id -u)" = 0 ]; then ROOT=""; elif command -v sudo >/dev/null && sudo -n true 2>/dev/null; then ROOT="sudo -n"; else ROOT="none"; fi

echo "1/4 Programs"
need=()
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null || need+=(ffmpeg)
command -v node >/dev/null || need+=(nodejs)
command -v npm >/dev/null || need+=(npm)
command -v python3 >/dev/null || need+=(python3)
python3 -c "import venv, ensurepip" 2>/dev/null || need+=(python3-venv)
if [ "$(uname)" = Linux ] && command -v fc-list >/dev/null; then
  fc-list | grep -qi "Comic Neue" || need+=(fonts-comic-neue)
  fc-list | grep -qi "Liberation Sans" || need+=(fonts-liberation)
elif [ "$(uname)" = Linux ]; then need+=(fontconfig fonts-comic-neue fonts-liberation); fi
if [ "${#need[@]}" -gt 0 ]; then
  echo "  missing: ${need[*]}"
  if command -v apt-get >/dev/null && [ "$ROOT" != none ]; then
    $ROOT apt-get update -qq && DEBIAN_FRONTEND=noninteractive $ROOT apt-get install -y -qq "${need[@]}" >/dev/null
  else
    echo "  I cannot install these here. An administrator has to run:  sudo apt-get install -y ${need[*]}   (Mac: brew install ffmpeg node python)"
    command -v ffmpeg >/dev/null && command -v npm >/dev/null && python3 -c "import venv, ensurepip" 2>/dev/null || exit 1
  fi
fi

echo "2/4 Python packages, 3D engine and browser (a few minutes the first time)"
[ -x .venv/bin/python ] || python3 -m venv .venv
.venv/bin/python studio.py setup

echo "3/4 Test picture"
.venv/bin/python studio.py stills episodes/04-invisible-one-day/04-cafe --shots 2,24,30 --cols 3

echo "4/4 Speed of this computer"
.venv/bin/python studio.py speed

echo
echo "READY. Look at episodes/04-invisible-one-day/04-cafe/stills.jpg"
echo "Always start the studio with:  .venv/bin/python studio.py ..."
