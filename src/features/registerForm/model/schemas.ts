import * as z from "zod"
import { FORM_ERROR_TEXT, MIN_LENGTH_PASSWORD } from "./consts"

export const registerFormSchema = z
  .object({
    username: z.string().min(1, { error: FORM_ERROR_TEXT.IS_REQUIRED }),
    email: z
      .string()
      .min(1, { error: FORM_ERROR_TEXT.IS_REQUIRED })
      .pipe(z.email({ error: FORM_ERROR_TEXT.EMAIL })),
    password: z
      .string()
      .min(1, { error: FORM_ERROR_TEXT.IS_REQUIRED })
      .min(MIN_LENGTH_PASSWORD, { error: FORM_ERROR_TEXT.PASSWORD }),
    confirmPassword: z.string().min(1, { error: FORM_ERROR_TEXT.IS_REQUIRED }),
    socialLinks: z.array(
      z.object({
        url: z
          .string()
          .min(1, { error: FORM_ERROR_TEXT.IS_REQUIRED })
          .pipe(
            z.url({
              protocol: /^https?$/,
              hostname: z.regexes.domain,
              error: FORM_ERROR_TEXT.SOCIAL_LINKS,
            }),
          ),
      }),
    ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: FORM_ERROR_TEXT.CONFIRM_PASSWORD,
    path: ["confirmPassword"],
  })
