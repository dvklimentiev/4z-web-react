# 4Z React App

Веб-приложение на React и Vite.

## Требования

- Node.js 20.19+ или 22.12+
- npm

## Установка

```bash
git clone https://github.com/1lyushken/4Z-react-app.git
cd 4Z-react-app
npm ci
```

## Настройка окружения

Создайте файл `.env` в корне проекта:

```env
VITE_WS_URL=ws://localhost:8080
```

Укажите актуальный адрес WebSocket-сервера. Не добавляйте `.env` в Git.

## Запуск

Запуск на стандартном порту:

```bash
npm run dev
```

Запуск на порту `9000`:

```bash
npm run dev -- --port 9000
```

Приложение будет доступно по адресу:

```text
http://localhost:9000
```

## Доступные команды

```bash
npm run dev      # запуск в режиме разработки
npm run build    # создание production-сборки
npm run preview  # просмотр production-сборки
npm run lint     # проверка кода ESLint
```

Готовая production-сборка создаётся в каталоге `dist`.
