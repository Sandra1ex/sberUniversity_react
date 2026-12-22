import styles from "./Notification.module.css"

interface NotificationProps {
  text: string
}

export const Notification = ({ text }: NotificationProps) => {
  return (
    <div className={styles.notification} role="status">
      {text}
    </div>
  )
}
