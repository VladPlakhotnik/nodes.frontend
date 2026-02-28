import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../../styles/theme'

export const Container = styled.div`
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
  width: 150px;
  height: 100px;
  align-items: center;
  border: 1px solid ${COLORS.LIGHT_GREY};
  border-radius: 10px;
  padding: 10px;
  background-color: ${COLORS.GREY};
  color: ${COLORS.WHITE};
`
export const Title = styled.div`
  font-size: ${FONT_SIZE.MEDIUM};
  font-weight: 600;
  border-bottom: 2px solid ${COLORS.WHITE};
`

export const Label = styled.div`
  font-size: ${FONT_SIZE.SMALL};
`
