import React, { ChangeEvent } from 'react'

import { Label, SelectContainer, StyledSelect } from './Select.styles'

interface SelectProps {
  label: string
  options: { value: string; label: string }[]
  value: string
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void
  themeType: 'dark' | 'light'
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onChange,
  themeType,
}) => {
  return (
    <SelectContainer>
      <Label themeType={themeType}>{label}</Label>
      <StyledSelect value={value} onChange={onChange} themeType={themeType}>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </StyledSelect>
    </SelectContainer>
  )
}
