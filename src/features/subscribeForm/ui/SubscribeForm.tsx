import { useActionState } from "react"
import { Input } from "shared/ui/Input"
import { subscribeAction } from "../model/subscribeAction"
import {
  FORM_BUTTON_TEXT,
  FORM_NOTIFICATION_TEXT,
  STEP_STAGES,
  SUBSCRIBE_INITIAL_STATE,
} from "../model/consts"
import styles from "./SubscribeForm.module.css"

export const SubscribeForm = () => {
  const [state, formAction, isPending] = useActionState(subscribeAction, SUBSCRIBE_INITIAL_STATE)

  return (
    <form className={styles.form} action={formAction} noValidate>
      {STEP_STAGES.EMAIL === state.step && (
        <>
          <Input
            name="email"
            type="email"
            placeholder="Email"
            defaultValue={state.email}
            error={state.error ?? undefined}
          />
          <button className={styles.submit} type="submit" disabled={isPending}>
            {FORM_BUTTON_TEXT.NEXT}
          </button>
        </>
      )}
      {STEP_STAGES.CONFIRM === state.step && (
        <>
          <p className={styles.text}>{`Подписать ${state.email} на рассылку?`}</p>
          {state.error && (
            <p className={styles.error} role="alert">
              {state.error}
            </p>
          )}
          <button className={styles.submit} type="submit" disabled={isPending}>
            {isPending ? FORM_BUTTON_TEXT.PENDING : FORM_BUTTON_TEXT.CONFIRM}
          </button>
        </>
      )}
      {STEP_STAGES.SUCCESS === state.step && (
        <p className={styles.text}>{FORM_NOTIFICATION_TEXT}</p>
      )}
    </form>
  )
}
