import * as z from "zod"
import { FORM_ERROR_TEXT } from "./consts"

export const subscribeFormSchema = z.object({
  email: z
    .string()
    .min(1, { error: FORM_ERROR_TEXT.IS_REQUIRED })
    .pipe(z.email({ error: FORM_ERROR_TEXT.EMAIL })),
})
