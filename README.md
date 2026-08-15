# Simple Node.js App

Простое веб-приложение на **Node.js + Express**, которое собирается в Docker image и запускается через **Docker Compose**.

## Структура проекта

```text
nodejs-app/
├── src/
│   └── server.js
├── package.json
├── package-lock.json
├── Dockerfile
├── compose.yaml
└── .dockerignore
```

## Требования

Для запуска проекта необходимы:

* Docker
* Docker Compose

Проверить установку:

```bash
docker --version
docker compose version
```

> Node.js и npm на хост-системе не обязательны для запуска приложения через Docker.

## Запуск

Клонируйте проект и перейдите в его директорию:

```bash
cd nodejs-app
```

Соберите Docker image и запустите контейнер:

```bash
docker compose up --build
```

После запуска приложение будет доступно по адресу:

```text
http://localhost:3000
```

## Проверка приложения

Проверить основной endpoint:

```bash
curl http://localhost:3000
```

Пример ответа:

```json
{
  "message": "Hello from Node.js!",
  "hostname": "..."
}
```

Проверить health endpoint:

```bash
curl http://localhost:3000/health
```

Ответ:

```json
{
  "status": "ok"
}
```

## Остановка

Остановить контейнер:

```bash
docker compose down
```

Если нужно пересобрать image после изменения исходного кода:

```bash
docker compose up --build
```

## Docker

Приложение использует официальный образ:

```dockerfile
FROM node:22-alpine
```

Dockerfile выполняет следующие шаги:

1. Использует Node.js 22 на базе Alpine Linux.
2. Создаёт рабочую директорию `/app`.
3. Копирует `package.json` и `package-lock.json`.
4. Устанавливает production-зависимости через `npm ci --omit=dev`.
5. Копирует исходный код приложения.
6. Запускает приложение от пользователя `node`, а не от `root`.
7. Открывает порт `3000`.
8. Запускает сервер через `npm start`.

## Docker Compose

Конфигурация `compose.yaml`:

```yaml
services:
  app:
    build:
      context: .
      dockerfile: Dockerfile

    ports:
      - "3000:3000"

    environment:
      PORT: 3000

    restart: unless-stopped
```

Порт контейнера `3000` пробрасывается на порт `3000` хост-системы:

```text
localhost:3000 → container:3000
```

## API

### `GET /`

Возвращает приветственное сообщение и hostname контейнера.

Пример:

```json
{
  "message": "Hello from Node.js!",
  "hostname": "container-id"
}
```

### `GET /health`

Health check приложения.

Ответ:

```json
{
  "status": "ok"
}
```

HTTP status:

```text
200 OK
```

## Установка зависимостей

Если нужно работать с проектом непосредственно на хост-системе, установите зависимости:

```bash
npm install
```

Эта команда создаст или обновит `package-lock.json`.

После этого зависимости можно устанавливать через:

```bash
npm ci
```

В Docker используется именно `npm ci`, поскольку проект должен содержать `package-lock.json`.

## Локальный запуск без Docker

Если Node.js установлен на компьютере:

```bash
npm install
npm start
```

Приложение запустится на:

```text
http://localhost:3000
```

Проверка:

```bash
curl http://localhost:3000/health
```

## Workflow

Типичный workflow проекта выглядит следующим образом:

```text
Source code
    │
    ▼
Dockerfile
    │
    ▼
docker compose build
    │
    ▼
Docker image
    │
    ▼
docker compose up
    │
    ▼
Running container
    │
    ▼
http://localhost:3000
```

## Полезные команды Docker

Посмотреть запущенные контейнеры:

```bash
docker compose ps
```

Посмотреть логи:

```bash
docker compose logs
```

Следить за логами в реальном времени:

```bash
docker compose logs -f
```

Перезапустить приложение:

```bash
docker compose restart
```

Остановить и удалить контейнеры:

```bash
docker compose down
```

Пересобрать image без использования старого cache:

```bash
docker compose build --no-cache
```

## License

This project is provided for educational and demonstration purposes.
