# 4Z React App

Клиентское приложение на React и Vite.

## Требования

- Node.js `20.19+` или `22.12+`
- npm
- Доступ к WebSocket-серверу

## Установка

```bash
git clone -b feature/user-transfer https://github.com/1lyushken/4Z-react-app.git
cd 4Z-react-app
npm ci
```

## Настройка окружения

Создайте файл `.env` в корне проекта:

```env
VITE_WS_URL=ws://адрес-websocket-сервера
```

Файл `.env` содержит локальные настройки и не должен добавляться в Git.

## Запуск

```bash
npm run dev
```

После запуска откройте адрес, указанный Vite в терминале. Обычно это:

```text
http://localhost:5173
```

### Запуск на порте 9000

````bash
npm run dev -- --port 9000

## Дополнительные команды

Проверка кода:

```bash
npm run lint
````

Сборка проекта:

```bash
npm run build
```

Предпросмотр собранной версии:

```bash
npm run preview
```
