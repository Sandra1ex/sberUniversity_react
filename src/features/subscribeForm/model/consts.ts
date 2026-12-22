import { type SubscribeState } from "./types"

export const FORM_ERROR_TEXT = {
  EMAIL: "Ошибочный формат email",
  IS_REQUIRED: "Поле обязательно для заполнения",
  REQUEST: "Не удалось оформить подписку. Попробуйте ещё раз",
} as const

export const STEP_STAGES = {
  EMAIL: "email",
  CONFIRM: "confirm",
  SUCCESS: "success",
} as const

export const SUBSCRIBE_INITIAL_STATE: SubscribeState = {
  email: "",
  step: STEP_STAGES.EMAIL,
  error: null,
}

export const FORM_BUTTON_TEXT = {
  NEXT: "Далее",
  CONFIRM: "Подтвердить",
  PENDING: "Отправляем…",
} as const

export const FORM_NOTIFICATION_TEXT = "Вы подписались!"

// Сервера нет: ответ имитируем задержкой, а на этот email всегда возвращаем ошибку
export const REQUEST_DELAY = 1000
export const EMAIL_WITH_ERROR = "error@test.ru"
