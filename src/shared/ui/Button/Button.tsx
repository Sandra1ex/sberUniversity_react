import type { ReactNode } from "react"
import styles from "./Button.module.css"

interface ButtonProps {
  text?: string
  icon?: ReactNode
  ariaLabel?: string
  variant: "default" | "error"
  isActive?: boolean
  onClick: () => void
}

export const Button = ({ text, icon, ariaLabel, variant, isActive, onClick }: ButtonProps) => {
  const activeClassName = isActive ? styles.active : ""
  const buttonClassName = `${styles.button} ${styles[variant]} ${activeClassName}`

  return (
    <button
      type="button"
      className={buttonClassName}
      aria-label={ariaLabel}
      aria-pressed={isActive}
      onClick={onClick}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {text}
    </button>
  )
}
