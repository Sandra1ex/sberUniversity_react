import { useState, useEffect } from "react"
import { useFieldArray, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "shared/ui/Button"
import { Notification } from "shared/ui/Notification"
import { TrashIcon } from "shared/ui/icons"
import { Input } from "shared/ui/Input"
import { registerFormSchema } from "../model/schemas"
import type { RegisterFormData } from "../model/types"
import {
  FORM_PLACEHOLDER_TEXT,
  FORM_BUTTON_TEXT,
  FORM_NOTIFICATION_TEXT,
  FORM_DEFAULT_VALUES,
  NOTIFICATION_DURATION,
} from "../model/consts"
import styles from "./RegisterForm.module.css"

export const RegisterForm = () => {
  const [isSuccess, setIsSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: FORM_DEFAULT_VALUES,
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialLinks",
  })

  useEffect(() => {
    if (!isSuccess) return
    const timerId = setTimeout(() => setIsSuccess(false), NOTIFICATION_DURATION)
    return () => clearTimeout(timerId)
  }, [isSuccess])

  const handleRegister = () => {
    setIsSuccess(true)
    reset()
  }

  const handleAddLink = () => {
    append({ url: "" })
  }

  const handleRemoveLink = (index: number) => () => {
    remove(index)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(handleRegister)} noValidate>
      <Input
        placeholder={FORM_PLACEHOLDER_TEXT.USERNAME}
        error={errors.username?.message}
        {...register("username")}
      />

      <Input
        placeholder={FORM_PLACEHOLDER_TEXT.EMAIL}
        error={errors.email?.message}
        {...register("email")}
        type="email"
      />

      <Input
        placeholder={FORM_PLACEHOLDER_TEXT.PASSWORD}
        error={errors.password?.message}
        {...register("password", {
          deps: ["confirmPassword"],
        })}
        type="password"
      />
      <Input
        placeholder={FORM_PLACEHOLDER_TEXT.CONFIRM_PASSWORD}
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
        type="password"
      />

      {fields.map((field, index) => {
        const linkError = errors.socialLinks?.[index]?.url
        return (
          <Input
            key={field.id}
            placeholder={FORM_PLACEHOLDER_TEXT.SOCIAL_LINK}
            error={linkError?.message}
            type="text"
            {...register(`socialLinks.${index}.url`)}
            action={
              <Button
                ariaLabel={FORM_BUTTON_TEXT.DELETE_LINK}
                icon={<TrashIcon />}
                variant="error"
                onClick={handleRemoveLink(index)}
              />
            }
          />
        )
      })}
      <Button text={FORM_BUTTON_TEXT.ADD_LINK} variant="default" onClick={handleAddLink} />
      <button className={styles.submit} type="submit">
        {FORM_BUTTON_TEXT.REGISTER}
      </button>
      {isSuccess && <Notification text={FORM_NOTIFICATION_TEXT} />}
    </form>
  )
}
