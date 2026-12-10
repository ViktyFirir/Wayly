export type PluralForms = readonly [string, string, string]

export const tourForms: PluralForms = ['тур', 'тура', 'туров']
export const dayForms: PluralForms = ['день', 'дня', 'дней']
export const nightForms: PluralForms = ['ночь', 'ночи', 'ночей']
export const directionForms: PluralForms = ['направление', 'направления', 'направлений']
export const adultForms: PluralForms = ['взрослый', 'взрослых', 'взрослых']
export const childForms: PluralForms = ['ребёнок', 'ребёнка', 'детей']

export function pluralize(count: number, forms: PluralForms): string {
  const [one, few, many] = forms
  const last = count % 10
  const tail = count % 100

  if (last === 1 && tail !== 11) return one
  if (last >= 2 && last <= 4 && (tail < 12 || tail > 14)) return few

  return many
}