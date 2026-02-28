import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const ModalBackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`

export const ModalContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  background: ${COLORS.GREY};
  border-radius: 10px;
  padding: 20px;
  width: 700px;
  height: 500px;
  text-align: center;
  color: ${COLORS.WHITE};
`

export const Title = styled.h2`
  margin-bottom: 20px;
`

export const GifText = styled.div`
  font-size: ${FONT_SIZE.XXXLARGE};
  margin: 20px 0;
`

export const Button = styled.button`
  background: ${COLORS.GREY};
  color: ${COLORS.WHITE};
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  width: 100px;
  transition: background 0.3s;

  &:hover {
    background: ${COLORS.LIGHT_GREY};
  }
`
