import { SubscribeForm } from "features/subscribeForm"
import styles from "./SubscribePage.module.css"

export const SubscribePage = () => {
  return (
    <div className={styles.page}>
      <h1>Подписка</h1>
      <SubscribeForm />
    </div>
  )
}
