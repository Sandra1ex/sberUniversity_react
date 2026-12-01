import TaskCard from "entities/task/ui/TaskCard"
import FilterButton from "shared/ui/FilterButton/FilterButton"
import type { UseTasksResult } from "../model/types"
import { EMPTY_TEXT, FILTER_OPTIONS } from "../model/consts"
import styles from "./TasksList.module.css"

type TasksListProps = UseTasksResult

const TasksList = ({ tasks, filter, setFilter, removeTask }: TasksListProps) => {
  return (
    <div className={styles.list}>
      <div className={styles.filters}>
        {FILTER_OPTIONS.map(({ value, label }) => (
          <FilterButton
            key={value}
            value={value}
            label={label}
            isActive={filter === value}
            onChange={setFilter}
          />
        ))}
      </div>

      {tasks.length === 0 && <p className={styles.empty}>{EMPTY_TEXT}</p>}

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} removeTask={removeTask} />
      ))}
    </div>
  )
}

export default TasksList
