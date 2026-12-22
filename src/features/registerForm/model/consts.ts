import { type RegisterFormData } from "./types"

export const MIN_LENGTH_PASSWORD = 6

export const FORM_ERROR_TEXT = {
  EMAIL: "Ошибочный формат email",
  PASSWORD: `Пароль должен содержать не менее ${MIN_LENGTH_PASSWORD} символов`,
  CONFIRM_PASSWORD: "Пароли должны совпадать",
  IS_REQUIRED: "Поле обязательно для заполнения",
  SOCIAL_LINKS: "Некорректный URL",
} as const

export const FORM_PLACEHOLDER_TEXT = {
  USERNAME: "Имя пользователя",
  EMAIL: "Email",
  PASSWORD: "Пароль",
  CONFIRM_PASSWORD: "Подтвердите пароль",
  SOCIAL_LINK: "Ссылка на соц. сеть",
} as const

export const FORM_BUTTON_TEXT = {
  REGISTER: "Зарегистрироваться",
  DELETE_LINK: "Удалить ссылку",
  ADD_LINK: "Добавить ссылку",
} as const

export const FORM_NOTIFICATION_TEXT = "Вы успешно зарегистрировались!"

export const FORM_DEFAULT_VALUES: RegisterFormData = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  socialLinks: [{ url: "" }],
}

export const NOTIFICATION_DURATION = 3000
