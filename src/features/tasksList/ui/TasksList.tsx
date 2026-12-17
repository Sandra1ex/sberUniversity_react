import { TaskCard } from "entities/task"
import { FilterButton } from "shared/ui/FilterButton"
import { EmptyState } from "shared/ui/EmptyState"
import happyLunaImg from "../assets/happy.webp"
import sadLunaImg from "../assets/sad.webp"
import sleepLunaImg from "../assets/sleep.webp"
import type { UseTasksResult } from "../model/types"
import { ALT_TEXT_EMPTY_STATE, FILTER_OPTIONS, TITLE_EMPTY_STATE } from "../model/consts"
import styles from "./TasksList.module.css"

type TasksListProps = UseTasksResult

export const TasksList = ({
  tasks,
  filter,
  setFilter,
  removeTask,
  isError,
  isLoading,
}: TasksListProps) => {
  return (
    <div className={styles.list}>
      {isError && (
        <EmptyState
          title={TITLE_EMPTY_STATE.ERROR}
          imgSrc={sadLunaImg}
          altText={ALT_TEXT_EMPTY_STATE.ERROR}
        />
      )}
      {isLoading && (
        <EmptyState
          title={TITLE_EMPTY_STATE.LOADING}
          imgSrc={sleepLunaImg}
          altText={ALT_TEXT_EMPTY_STATE.LOADING}
        />
      )}
      {!isError && !isLoading ? (
        <>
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

          {tasks.length === 0 && (
            <EmptyState
              title={TITLE_EMPTY_STATE.EMPTY}
              imgSrc={happyLunaImg}
              altText={ALT_TEXT_EMPTY_STATE.EMPTY}
            />
          )}

          <div className={styles.cards}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} removeTask={removeTask} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
