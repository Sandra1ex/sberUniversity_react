import type { ComponentProps, ReactNode } from "react"
import styles from "./Input.module.css"

interface InputProps extends ComponentProps<"input"> {
  error?: string
  action?: ReactNode
}

export const Input = ({ placeholder, error, action, ...props }: InputProps) => {
  return (
    <div className={styles.field}>
      <div className={styles.row}>
        <input
          className={styles.input}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          {...props}
        />
        {action}
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}
