import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../../styles/theme'

export const Container = styled.div`
  position: fixed;
  top: 25%;
  right: 20px;
  height: 400px;
  width: 250px;
  background-color: ${COLORS.GREY};
  padding: 20px 50px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
`

export const Title = styled.h2`
  font-size: ${FONT_SIZE.XXLARGE};
  margin-bottom: 20px;
`

export const Box = styled.div`
  width: 100%;
`

export const Input = styled.input`
  width: 90%;
  padding: 12px;
  margin-bottom: 20px;
  border: 1px solid ${COLORS.BLACK};
  border-radius: 10px;
  font-size: ${FONT_SIZE.MEDIUM};
`
export const CrossSvg = styled.img`
  cursor: pointer;
  width: 50px;
  height: 50px;
  margin: 10px 0;
  transform: rotate(0deg);
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(90deg);
  }
`
