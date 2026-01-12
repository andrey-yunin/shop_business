# === Этап 1: Сборка (Builder) ===
FROM node:20-alpine AS builder

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json и lock-файлы
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем остальной код приложения
COPY . .

# Собираем приложение для продакшена
RUN npm run build

# === Этап 2: Запуск (Runner) ===
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Копируем результат standalone-сборки из этапа "builder"
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Запускаем сервер Next.js
CMD ["node", "server.js"]