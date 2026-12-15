/** Адрес каталога с готовым поиском: слово уходит в параметр q */
export function getCatalogLink(query: string): string {
  return `/tours?${new URLSearchParams({ q: query }).toString()}`
}