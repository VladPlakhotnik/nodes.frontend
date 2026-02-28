import styled from 'styled-components'

import { COLORS } from '../../styles/theme'

export const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  color: ${COLORS.GREY};
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1190;
`

export const ModalContent = styled.div<{ colorMode: string }>`
  background-color: ${({ colorMode }) =>
    colorMode === 'dark' ? COLORS.GREY : COLORS.WHITE};
  color: ${({ colorMode }) =>
    colorMode === 'dark' ? COLORS.WHITE : COLORS.GREY};
  width: 300px;
  padding: 20px;
  border-radius: 5px;
  text-align: center;
`

export const ModalButton = styled.button`
  margin: 10px;
  padding: 10px 20px;
  background-color: ${COLORS.LAVENDER};
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`

export const CrossSvg = styled.img`
  position: relative;
  bottom: 70px;
  left: 20px;
  cursor: pointer;
  width: 50px;
  height: 50px;
  margin: 10px 0 20px 0;
  transform: rotate(0deg);
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(90deg);
  }
`
