import { type SubscribeState } from "./types"
import { subscribeFormSchema } from "./schemas"
import { EMAIL_WITH_ERROR, FORM_ERROR_TEXT, REQUEST_DELAY, STEP_STAGES } from "./consts"

export const subscribeAction = async (
  prevState: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> => {
  if (prevState.step === STEP_STAGES.EMAIL) {
    const email = String(formData.get("email"))
    const result = subscribeFormSchema.safeParse({ email })

    if (!result.success) {
      return { ...prevState, email, error: result.error.issues[0].message }
    }
    return { ...prevState, step: STEP_STAGES.CONFIRM, email, error: null }
  }
  if (prevState.step === STEP_STAGES.CONFIRM) {
    await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY))

    if (prevState.email === EMAIL_WITH_ERROR) {
      return { ...prevState, error: FORM_ERROR_TEXT.REQUEST }
    }
    return { ...prevState, step: STEP_STAGES.SUCCESS, error: null }
  }
  return prevState
}
