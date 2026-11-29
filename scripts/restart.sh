#!/bin/sh
# Rebuild and restart the production preview on :3042 (only our port).
cd "$(dirname "$0")/.." || exit 1
npm run build || exit 1
kill $(lsof -ti tcp:3042 -sTCP:LISTEN) 2>/dev/null
sleep 1
nohup npx next start -p 3042 > /tmp/butik.log 2>&1 &
sleep 3 && curl -s -o /dev/null -w "http://localhost:3042 → %{http_code}\n" http://localhost:3042/
