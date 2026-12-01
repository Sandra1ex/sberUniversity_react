# LESSON-1 — Архитектура React-приложений (FSD)

Ветка: `lesson-1`

## Запуск

```bash
npm ci && npm run dev
npm run build
npm run lint
```

## Чеклист

### 1. Создание проекта по FSD

- [x] Проект запускается без ошибок — 1 балл
- [x] Структура соответствует FSD — 1 балл
- [x] Настроены ESLint и Prettier с конфигурацией, отражающей принципы FSD — 1 балл

### 2. Сущность Task

- [x] Типизация и структура — 1 балл — [types.ts](src/entities/task/model/types.ts)
- [x] Компонент `TaskCard` с презентационной логикой — 1 балл — [TaskCard.tsx](src/entities/task/ui/TaskCard.tsx)
- [x] Стили через `.module.css` — 1 балл — [TaskCard.module.css](src/entities/task/ui/TaskCard.module.css)

### 3. Список задач

- [x] Хук реализует фильтрацию и удаление — 1 балл — [useTasks.ts](src/features/tasksList/model/useTasks.ts)
- [x] Компонент `TaskList` отображает отфильтрованные задачи — 1 балл — [TasksList.tsx](src/features/tasksList/ui/TasksList.tsx)
- [x] Используется state-хук и проброс пропсов — 1 балл — [TaskWidget.tsx](src/widgets/task/TaskWidget.tsx) → [TasksList.tsx](src/features/tasksList/ui/TasksList.tsx) → [TaskCard.tsx](src/entities/task/ui/TaskCard.tsx)

### 4. Вывод задач на странице

- [x] Страница и виджет работают корректно — 1 балл — [TaskPage.tsx](src/pages/tasks/ui/TaskPage.tsx), [TaskWidget.tsx](src/widgets/task/TaskWidget.tsx)
- [x] Читаемый, чистый и модульный код — 1 балл

### Бонус

- [x] `FilterButton` в `shared/ui`, используется внутри списка задач — 1 балл — [FilterButton.tsx](src/shared/ui/FilterButton/FilterButton.tsx)
