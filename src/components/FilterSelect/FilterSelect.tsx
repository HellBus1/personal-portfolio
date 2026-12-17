import { ReactNode } from 'react'
import { IoChevronDownOutline } from 'react-icons/io5'

export interface FilterSelectOption {
  value: string
  label: string
}

export interface FilterSelectProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  defaultOption: string
  options: FilterSelectOption[]
  icon: ReactNode
}

const FilterSelect = ({
  id,
  label,
  value,
  onChange,
  defaultOption,
  options,
  icon
}: FilterSelectProps) => (
  <div className='relative'>
    <label htmlFor={id} className='sr-only'>
      {label}
    </label>
    <span
      aria-hidden='true'
      className='absolute left-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
    >
      {icon}
    </span>
    <select
      id={id}
      className='w-full h-10 pl-9 pr-9 rounded-lg bg-base-100 border border-base-content/20 text-sm text-neutral-content focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary transition-colors appearance-none cursor-pointer'
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value=''>{defaultOption}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    <IoChevronDownOutline
      aria-hidden='true'
      className='absolute right-3 top-1/2 -translate-y-1/2 text-base-content/75 pointer-events-none'
      size={15}
    />
  </div>
)

export default FilterSelect
