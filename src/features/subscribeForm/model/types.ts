import type * as z from "zod"
import type { subscribeFormSchema } from "./schemas"
import { STEP_STAGES } from "./consts"

export type SubscribeFormData = z.infer<typeof subscribeFormSchema>

export interface SubscribeState {
  step: (typeof STEP_STAGES)[keyof typeof STEP_STAGES]
  email: string
  error: string | null
}
