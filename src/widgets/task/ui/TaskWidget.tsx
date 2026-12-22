import { TasksList, useTasks } from "features/tasksList"
import styles from "./TaskWidget.module.css"

export const TaskWidget = () => {
  const { tasks, filter, setFilter, removeTask, isError, isLoading } = useTasks()

  return (
    <div className={styles.widget}>
      <TasksList
        tasks={tasks}
        filter={filter}
        setFilter={setFilter}
        removeTask={removeTask}
        isError={isError}
        isLoading={isLoading}
      />
    </div>
  )
}
