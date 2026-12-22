import type { PAGES_VALUES } from "./consts"

export type PageType = (typeof PAGES_VALUES)[keyof typeof PAGES_VALUES]
