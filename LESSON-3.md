# LESSON-3 — RTK Query и управление задачами

Ветка: `lesson-3`

## Запуск

```bash
npm ci && npm run dev
npm run build
npm run lint
```

## Чеклист

### 1. Создание API-модуля через RTK Query

- [x] API корректно описан и экспортирует хук `useGetTasksQuery` — 1 балл — [useGetTasksQuery](src/entities/task/api/tasksApi.ts)
- [x] Загрузка задач происходит без ошибок — 1 балл
- [x] Используется `transformResponse` для получения массива — 1 балл — [transformResponse](src/entities/task/api/tasksApi.ts)

### 2. Отображение задач в интерфейсе

- [x] Реализован хук `useTasks`, в котором данные загружаются через `useGetTasksQuery` — 1 балл — [useTasks](src/features/tasksList/model/useTasks.ts)
- [x] Задачи отображаются в интерфейсе — 1 балл
- [x] Код структурирован и соответствует FSD — 1 балл

### 3. Локальное удаление задачи

- [x] Использован `useEffect` для загрузки данных в `useState` — 1 балл — [useTasks](src/features/tasksList/model/useTasks.ts)
- [x] Реализована функция `removeTask` — 1 балл — [removeTask](src/features/tasksList/model/useTasks.ts)
- [x] После удаления задача исчезает из UI — 1 балл

### Дополнительная задача

- [x] `baseApi` создан и экспортирован из `shared/api/baseApi.ts`, `tagTypes` включает `Tasks` — 1 балл — [tagTypes](src/shared/api/baseApi.ts)
- [x] `tasksApi` использует `injectEndpoints` от `baseApi`; `getTasks` корректно возвращает `Task[]` — 1 балл — [tasksApi](src/entities/task/api/tasksApi.ts)
- [x] В store подключены `baseApi.reducer` и `baseApi.middleware` один раз — 1 балл — [store](src/app/store.ts)

## Не сделано / вопросы

Все пункты задания выполнены, вопросов нет.
