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

```bash
npm run dev
```

По умолчанию приложение доступно по адресу:

```text
http://localhost:5173
```

## Доступные команды

```bash
npm run dev      # запуск в режиме разработки
npm run build    # создание production-сборки
npm run preview  # просмотр production-сборки
npm run lint     # проверка кода ESLint
```

Готовая production-сборка создаётся в каталоге `dist`.
