import Button from "shared/ui/Button/Button"
import type { Task } from "../model/types"
import { STATUS_TEXT } from "../model/consts"
import styles from "./TaskCard.module.css"

interface TaskCardProps {
  task: Task
  removeTask: (id: string) => void
}

const TaskCard = ({ task, removeTask }: TaskCardProps) => {
  const cardClassName = task.completed ? `${styles.card} ${styles.completed}` : styles.card
  const statusText = task.completed ? STATUS_TEXT.COMPLETED : STATUS_TEXT.NOT_COMPLETED

  const handleRemoveTask = () => {
    removeTask(task.id)
  }

  return (
    <div className={cardClassName}>
      <h2 className={styles.title}>{task.title}</h2>
      <p className={styles.status}>{statusText}</p>
      <Button text="Удалить" variant="error" onClick={handleRemoveTask} />
    </div>
  )
}

export default TaskCard
