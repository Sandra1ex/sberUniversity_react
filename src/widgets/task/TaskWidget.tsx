import TasksList from "features/tasksList/ui/TasksList"
import useTasks from "features/tasksList/model/useTasks"
import styles from "./TaskWidget.module.css"

const TaskWidget = () => {
  const { tasks, filter, setFilter, removeTask } = useTasks()

  return (
    <div className={styles.widget}>
      <TasksList tasks={tasks} filter={filter} setFilter={setFilter} removeTask={removeTask} />
    </div>
  )
}

export default TaskWidget
