#!/usr/bin/env bash

function pause() {
   read -p "$*"
}
windows() { [[ -n "$WINDIR" ]]; }

cd "$(dirname "$0")"
root="$(pwd)"

echo "root: $root"

init() {
   if [ ! -d "$2/node_modules" ]; then
      echo "not exesit: $2"
      mkdir -p $2
      cp -v "$1\\package.json" "$2\\package.json"
      cd "$2" && npm "install" &&
      cd "$(dirname "$0")"
   fi
}

mklink() {
   init "$1" "$2"
   if windows; then
      targetNode=$(echo "$1" | sed -e "s/\//\\\\/g")
      rootNode=$(echo "$2" | sed -e "s/\//\\\\/g")
      cmd <<< "mklink /D \"$targetNode\node_modules\" \"$rootNode\node_modules\"" > /dev/null
   else
      ln -s "$2/node_modules" "$1/node_modules"
   fi
   echo ''
}

# rm -r "SERVER\node_modules"
# rm -r "CLIENT\node_modules"
# mklink "SERVER" "D:\WWW\nodejs\server" &
mklink "CLIENT" "D:\WWW\nodejs\nuxt3"
cd "$(dirname "$0")"
# cd "./SERVER" && yarn "run" "watch" &
cd "./CLIENT" && npm "run" "start"

# run dev $1
# pause 'Press [Enter] key to continue...'