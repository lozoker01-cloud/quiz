#!/bin/bash
# Первый запуск: bash deploy.sh https://github.com/ЛОГИН/quiz.git
# Обновление: bash deploy.sh
set -e
DIR=/opt/quiz
if [ ! -d "$DIR" ]; then
  command -v node >/dev/null || { curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -; sudo apt install -y nodejs git; }
  command -v pm2 >/dev/null || sudo npm i -g pm2
  sudo git clone "$1" $DIR && sudo chown -R $USER $DIR
  cd $DIR && npm install && pm2 start server.js --name quiz && pm2 save
  echo "Запущено на порту 3000"
else
  cd $DIR && git pull && npm install && pm2 restart quiz
fi
