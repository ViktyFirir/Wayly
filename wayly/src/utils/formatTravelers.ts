import { adultForms, childForms, pluralize } from './pluralize'

// «2 взрослых, 1 ребёнок»; если детей нет — только «2 взрослых»
export function formatTravelers(adults: number, children: number): string {
  const adultsText = `${adults} ${pluralize(adults, adultForms)}`

  if (children === 0) return adultsText

  return `${adultsText}, ${children} ${pluralize(children, childForms)}`
}