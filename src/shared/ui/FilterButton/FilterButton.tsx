import Button from "../Button/Button"

interface FilterButtonProps<T extends string> {
  value: T
  label: string
  isActive: boolean
  onChange: (value: T) => void
}

const FilterButton = <T extends string>({
  value,
  label,
  isActive,
  onChange,
}: FilterButtonProps<T>) => {
  const handleChange = () => {
    onChange(value)
  }

  return <Button text={label} variant="default" isActive={isActive} onClick={handleChange} />
}

export default FilterButton
