#!/bin/bash

# --- Установка и настройка Docker Compose (Linux Mint/Ubuntu) ---
sudo apt-get update
# 1. Установка ключей и репозитория (Mint использует базу Ubuntu)
sudo apt-get install -y ca-certificates curl gnupg
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$UBUNTU_CODENAME") stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# 2. Установка Docker и плагина Compose
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# --- Настройка прав и запуск службы (если ошибка "Cannot connect to the Docker daemon") ---
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER
newgrp docker

# --- Работа с Dev-окружением (Docker Compose v2) ---
# Запуск из корня проекта
docker compose up --build -d

# Просмотр статуса и логов
docker compose ps
docker compose logs -f
docker compose logs -f frontend

# Полная остановка и удаление контейнеров
docker compose down

# Работа внутри контейнера
docker exec -it djangoshop_backend python manage.py createsuperuser
docker exec -it djangoshop_backend python manage.py changepassword admin

# --- Работа с Prod-окружением (Docker Compose v2) ---
# Запуск prod-конфигурации
docker compose -f docker-compose.prod.yml up -d --build

# Принудительное пересоздание конкретного сервиса
docker compose -f docker-compose.prod.yml up -d --force-recreate backend
docker compose -f docker-compose.prod.yml up -d --force-recreate frontend

# Перезапуск сервиса
docker compose -f docker-compose.prod.yml restart nginx

# Просмотр логов prod-окружения
docker compose -f docker-compose.prod.yml logs --tail=100 frontend backend nginx

# Полная очистка prod-окружения
docker compose -f docker-compose.prod.yml down

# Исправление файлов "на лету" (sed)
# sed -i "s|../../../../types|../../../types|g" frontend/src/app/\(shop\)/profile/page.tsx

# Поиск процессов, занимающих порт
# sudo lsof -i :3000
# killall node