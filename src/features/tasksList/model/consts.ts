export const FILTERS = {
  ALL: "all",
  COMPLETED: "completed",
  INCOMPLETE: "incomplete",
} as const

export const FILTER_OPTIONS = [
  { value: FILTERS.ALL, label: "Все" },
  { value: FILTERS.COMPLETED, label: "Выполненные" },
  { value: FILTERS.INCOMPLETE, label: "Невыполненные" },
] as const

export const ALT_TEXT_EMPTY_STATE = {
  ERROR: "Ротвейлер Луна плачет",
  LOADING: "Ротвейлер Луна спит на подушке",
  EMPTY: "Ротвейлер Луна радуется",
}

export const TITLE_EMPTY_STATE = {
  ERROR: "Ошибка загрузки задач. Пожалуйста, попробуйте позже.",
  LOADING: "Загрузка задач...",
  EMPTY: "Задач нет",
}
