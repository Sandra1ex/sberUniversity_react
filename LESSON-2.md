# LESSON-2 — Оптимизация производительности в React

Ветка: `lesson-2`

## Запуск

```bash
npm ci && npm run dev
npm run build
npm run lint
```

## Чеклист

### 1. Оптимизация TaskCard с помощью React.memo

- [x] Компонент `TaskCard` обернут в `React.memo` — 1 балл — [TaskCard.tsx](src/entities/task/ui/TaskCard.tsx)
- [x] Поведение корректное, props не создаются заново — 1 балл
- [x] Код читаемый и чистый — 1 балл

### 2. Мемоизация списка задач с useMemo

- [x] `useMemo` применяется для фильтрации — 1 балл — [useTasks.ts](src/features/tasksList/model/useTasks.ts)
- [x] UI обновляется корректно — 1 балл
- [x] Поведение не ломается — 1 балл

### 3. Мемоизация функций с useCallback

- [x] Используется `useCallback` для функции `removeTask` — 1 балл — [useTasks.ts](src/features/tasksList/model/useTasks.ts)
- [x] Функции корректно передаются — 1 балл
- [x] Поведение не ломается — 1 балл

### Дополнительная задача

- [x] Есть скриншот работы с Profiler — 1 балл — [lesson-2-delete.png](docs/lesson-2-delete.png) и [lesson-2-filter.png](docs/lesson-2-filter.png)
- [x] Есть комментарии к скриншоту с пояснениями — 1 балл — [README.md](README.md)
- [x] Есть анализ 2+ компонентов — 1 балл — [README.md](README.md)

Все пункты задания выполнены, вопросов нет.

## Не сделано / вопросы

После ревью первого домашнего задания был оставлен комментарий с советом о том, чтобы:

- [x] Добавить каждому слайсу `index.ts` с публичным API
- [x] Импортировать модули через `index.ts`
- [x] Перейти на именованные экспорты
