import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const PaginationContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
`

export const PaginationInfo = styled.div`
  font-size: ${FONT_SIZE.SMALL};
  color: ${COLORS.GREY};
`

export const PaginationButton = styled.button<{ active?: boolean }>`
  padding: 10px 15px;
  margin: 0 5px;
  border: 1px solid ${COLORS.LIGHT_GREY};
  border-radius: 5px;
  background-color: ${({ active }) =>
    active ? COLORS.LAVENDER : COLORS.WHITE};
  color: ${({ active }) => (active ? COLORS.WHITE : COLORS.GREY)};
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`
