#!/bin/sh

# Ждем доступности БД, чтобы не упасть при запуске
if [ "$DB_HOST" ]; then
    echo "Waiting for postgres at $DB_HOST:5432..."
    while ! nc -z $DB_HOST 5432; do
      sleep 0.5
    done
    echo "PostgreSQL started"
fi

# Применяем миграции БД
echo "Applying migrations..."
python manage.py migrate

# Собираем статические файлы для Nginx
echo "Collecting static files..."
ALLOWED_HOSTS='*' python manage.py collectstatic --no-input --clear

# Запускаем основную команду (Gunicorn)
exec "$@"