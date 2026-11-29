import styles from "./Button.module.css"

interface ButtonProps {
  text: string
  variant: "default" | "error"
  isActive?: boolean
  onClick: () => void
}

const Button = ({ text, variant, isActive, onClick }: ButtonProps) => {
  const activeClassName = isActive ? styles.active : ""
  const buttonClassName = `${styles.button} ${styles[variant]} ${activeClassName}`

  return (
    <button type="button" className={buttonClassName} aria-pressed={isActive} onClick={onClick}>
      {text}
    </button>
  )
}

export default Button
