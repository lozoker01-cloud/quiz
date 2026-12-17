#!/usr/bin/env bash
# diag_play.sh — диагностика «ERR_CONNECTION_ABORTED / бесконечная загрузка» страницы игрока при HTTPS.
# Запуск на сервере:  bash diag_play.sh https://ваш-домен [порт_приложения]
# Ничего не меняет, только проверяет и печатает подсказки. Результат пришлите целиком.
URL="${1:-}"; PORT="${2:-3000}"
if [ -z "$URL" ]; then echo "Использование: bash $0 https://ваш-домен [порт_приложения]"; exit 1; fi
URL="${URL%/}"
HOST="$(echo "$URL" | sed -E 's#^https?://##; s#[/:].*$##')"
WARN=0
say() { echo; echo "== $1 =="; }
warn() { echo "  ⚠ $1"; WARN=1; }

say "1. Приложение"
if command -v pm2 >/dev/null 2>&1; then pm2 status 2>/dev/null | head -15; else echo "  pm2 не найден"; fi
code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 8 "http://127.0.0.1:${PORT}/play" || true)"
echo "  локально http://127.0.0.1:${PORT}/play -> ${code:-нет ответа}"
[ "$code" = "200" ] || warn "приложение не отвечает на порту ${PORT}: проверьте pm2 status / pm2 logs"

say "2. DNS (AAAA-запись часто ломает мобильные сети)"
echo "  A:";    getent ahostsv4 "$HOST" 2>/dev/null | awk '{print "   " $1}' | sort -u
V6="$(getent ahostsv6 "$HOST" 2>/dev/null | awk '{print $1}' | grep ':' | sort -u || true)"
echo "  AAAA:"; if [ -n "$V6" ]; then echo "$V6" | sed 's/^/   /'; else echo "   нет"; fi
if [ -n "$V6" ]; then
  if ss -ltn 2>/dev/null | grep -qE '\[::\]:443|\*:443'; then echo "  (сервер слушает 443)"; fi
  v6code="$(curl -6 -s -o /dev/null -w '%{http_code}' --max-time 10 "$URL/play" || true)"
  echo "  открытие по IPv6 -> ${v6code:-нет ответа}"
  [ "$v6code" = "200" ] || warn "у домена есть AAAA-запись, но по IPv6 страница не открывается: удалите AAAA-запись у домена или настройте IPv6. Телефоны в IPv6-сетях получают ERR_CONNECTION_ABORTED."
fi

say "3. HTTPS и протоколы"
for v in --http1.1 --http2; do
  r="$(curl -s -o /dev/null -w '%{http_code} за %{time_total}s' --max-time 15 $v "$URL/play?code=0000" || true)"
  echo "  curl $v -> ${r:-ошибка}"
done
H="$(curl -sI --max-time 10 "$URL/play" || true)"
echo "$H" | sed -n '1,14p' | sed 's/^/  /'
if echo "$H" | grep -qi '^alt-svc:.*h3'; then
  echo "  сервер объявляет HTTP/3 (QUIC, UDP 443)"
  warn "HTTP/3 включён: если UDP 443 закрыт в панели хостинга или фильтруется сетью, Chrome на телефонах может обрывать соединение. Быстрый тест: отключить HTTP/3 (команда ниже)."
fi

say "4. Сертификат"
echo | openssl s_client -servername "$HOST" -connect "${HOST}:443" 2>/dev/null | openssl x509 -noout -subject -issuer -dates 2>/dev/null | sed 's/^/  /' || echo "  не удалось прочитать сертификат"
exp="$(echo | openssl s_client -servername "$HOST" -connect "${HOST}:443" 2>/dev/null | openssl x509 -noout -checkend 0 2>&1 || true)"
echo "$exp" | grep -qi 'will expire' && warn "сертификат истёк"

say "5. Socket.IO и сжатие"
sio="$(curl -s --max-time 10 "$URL/socket.io/?EIO=4&transport=polling" | head -c 160 || true)"
echo "  polling: ${sio:-нет ответа}"
echo "$sio" | grep -q 'sid' || warn "Socket.IO по polling не отвечает через прокси"
ws="$(curl -s -i -N --max-time 6 -H 'Connection: Upgrade' -H 'Upgrade: websocket' -H 'Sec-WebSocket-Version: 13' -H 'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==' "$URL/socket.io/?EIO=4&transport=websocket" 2>/dev/null | head -3 | tr -d '\r' || true)"
echo "  websocket:"; echo "$ws" | sed 's/^/   /'
echo "$ws" | grep -q '101' || warn "WebSocket не поднимается (101 Switching Protocols): проверьте заголовки Upgrade/Connection в nginx; Caddy делает это сам"
plain="$(curl -s -o /dev/null -w '%{size_download}' --max-time 10 "$URL/play" || true)"
gz="$(curl -s -o /dev/null -w '%{size_download}' --max-time 10 -H 'Accept-Encoding: gzip' "$URL/play" || true)"
echo "  /play: без сжатия ${plain} байт, со сжатием ${gz} байт"

say "6. Порты и веб-сервер"
ss -ltnup 2>/dev/null | grep -E "[:.](80|443|${PORT})[[:space:]]" | sed 's/^/  /' || true
for s in caddy nginx apache2; do st="$(systemctl is-active "$s" 2>/dev/null || true)"; [ "$st" = "active" ] && echo "  $s: активен"; done
if command -v ufw >/dev/null 2>&1; then ufw status 2>/dev/null | sed -n '1,12p' | sed 's/^/  /'; fi

say "Итог"
if [ "$WARN" = "0" ]; then
  echo "  Явных проблем на сервере не найдено. Тогда посмотрите на телефоне, какой адрес в строке браузера после сканирования QR:"
  echo "  он должен быть https://${HOST}/play?code=... (а не http://IP...). QR строится из адреса, по которому открыт экран ведущего."
else
  echo "  Найдены предупреждения (⚠ выше)."
fi
echo
echo "Если включён Caddy и подозрение на HTTP/3, отключите его так:"
echo "  sudo cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.bak-h3"
echo "  sudo sed -i '1i {\\n    servers {\\n        protocols h1 h2\\n    }\\n}\\n' /etc/caddy/Caddyfile && sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy"
