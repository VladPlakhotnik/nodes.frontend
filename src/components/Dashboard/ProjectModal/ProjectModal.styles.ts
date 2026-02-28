import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../../styles/theme'

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1;
`

export const ModalContainer = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: ${COLORS.WHITE};
  padding: 50px;
  border-radius: 8px;
  width: 400px;
  z-index: 2;
`

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`

export const ModalTitle = styled.h2`
  margin: 0;
`

export const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: ${FONT_SIZE.LARGE};
  cursor: pointer;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`

export const Input = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
`

export const TextArea = styled.textarea`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: ${FONT_SIZE.MEDIUM};
  resize: none;
  height: 100px;
`

export const SubmitButton = styled.button`
  padding: 10px 20px;
  background-color: ${COLORS.LAVENDER};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: ${COLORS.GREY};
  }
`

export const CrossSvg = styled.img`
  position: absolute;
  top: 25%;
  right: 30%;
  cursor: pointer;
  width: 50px;
  height: 50px;
  transform: rotate(0deg);
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(90deg);
  }
`
