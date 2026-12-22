export const PAGES_VALUES = {
  TASKS: "tasks",
  REGISTER: "register",
  SUBSCRIBE: "subscribe",
} as const

export const PAGES = [
  { value: PAGES_VALUES.TASKS, label: "Задачи" },
  { value: PAGES_VALUES.REGISTER, label: "Регистрация" },
  { value: PAGES_VALUES.SUBSCRIBE, label: "Подписка" },
] as const

export const PROJECT_NAME = "SberUniversity Homework"
