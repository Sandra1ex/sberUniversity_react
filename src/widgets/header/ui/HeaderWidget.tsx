import { FilterButton } from "shared/ui/FilterButton"
import type { PageType } from "../model/types"
import { PAGES, PROJECT_NAME } from "../model/consts"
import styles from "./HeaderWidget.module.css"

interface HeaderWidgetProps {
  setPage: (page: PageType) => void
  page: PageType
}

export const HeaderWidget = ({ setPage, page }: HeaderWidgetProps) => {
  return (
    <header className={styles.header}>
      <span className={styles.logo}>{PROJECT_NAME}</span>
      <nav className={styles.nav}>
        {PAGES.map(({ value, label }) => (
          <FilterButton
            key={value}
            value={value}
            label={label}
            isActive={page === value}
            onChange={setPage}
          />
        ))}
      </nav>
    </header>
  )
}
