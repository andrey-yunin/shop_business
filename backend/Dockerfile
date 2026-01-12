# Используем официальный легкий образ Python
FROM python:3.12-slim

# Устанавливаем рабочую директорию внутри контейнера
WORKDIR /app

# Запрещаем Python писать .pyc файлы и буферизировать вывод (для логов)
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# Устанавливаем системные зависимости (netcat нужен для entrypoint скрипта ожидания БД)
RUN apt-get update && apt-get install -y netcat-openbsd && rm -rf /var/lib/apt/lists/*

# Обновляем pip и устанавливаем зависимости
RUN pip install --upgrade pip
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
# Устанавливаем Gunicorn (производительный сервер для Django)
RUN pip install gunicorn

# Копируем код проекта
COPY . .

# Копируем скрипт точки входа и даем права на выполнение
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Команда запуска: используем Gunicorn на порту 8000
# djangoshop_core.wsgi:application — это путь к вашему WSGI приложению
ENTRYPOINT ["/entrypoint.sh"]
CMD ["gunicorn", "djangoshop_core.wsgi:application", "--bind", "0.0.0.0:8000"]