import type * as z from "zod"
import type { registerFormSchema } from "./schemas"

export type RegisterFormData = z.infer<typeof registerFormSchema>
