import { sortKeys, sortLabels } from '../../data/sort'
import type { SortKey } from '../../types'
import Select, { type SelectOption } from '../Select/Select'

const options: SelectOption<SortKey>[] = sortKeys.map((key) => ({
  value: key,
  label: sortLabels[key],
}))

type SortSelectProps = {
  value: SortKey
  onChange: (sort: SortKey) => void
}

function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <Select
      ariaLabel="Сортировка"
      prefix="Сортировка:"
      size="compact"
      align="right"
      value={value}
      options={options}
      onChange={onChange}
    />
  )
}

export default SortSelect