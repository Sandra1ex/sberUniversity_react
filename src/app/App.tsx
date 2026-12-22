import { useState } from "react"
import { HeaderWidget, PAGES_VALUES } from "widgets/header"
import { RegisterPage } from "pages/register"
import { TaskPage } from "pages/tasks"
import { SubscribePage } from "pages/subscribe"
import type { PageType } from "widgets/header"
import "./App.css"

export const App = () => {
  const [page, setPage] = useState<PageType>(PAGES_VALUES.TASKS)

  return (
    <main>
      <HeaderWidget setPage={setPage} page={page} />
      {page === PAGES_VALUES.TASKS && <TaskPage />}
      {page === PAGES_VALUES.REGISTER && <RegisterPage />}
      {page === PAGES_VALUES.SUBSCRIBE && <SubscribePage />}
    </main>
  )
}
