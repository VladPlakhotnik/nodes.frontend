import styled from 'styled-components'

import { getMethodColor } from '../../helpers'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`

export const ModalContent = styled.div`
  background-color: ${COLORS.GREY};
  padding: 50px 100px;
  border-radius: 8px;
  max-width: 50%;
  height: 70%;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: relative;
`

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
`

export const Title = styled.h2`
  width: 100%;
  font-size: ${FONT_SIZE.XXXLARGE};
  text-align: center;
  margin-bottom: 50px;
`
export const InfoBox = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
`

export const Title2 = styled.div`
  font-size: ${FONT_SIZE.XLARGE};
`

export const VariableBox = styled.div`
  display: flex;
  gap: 20px;
  margin: 20px 0;
`

export const PathVariables = styled.div`
  width: 100%;
  font-size: ${FONT_SIZE.XLARGE};
  padding-bottom: 10px;
  border-bottom: 2px solid ${COLORS.WHITE};
  margin: 20px 0;
`

export const Variable = styled.div`
  background-color: ${COLORS.WHITE};
  color: ${COLORS.GREY};
  width: 100px;
  text-align: center;
  border-radius: 10px;
`

export const RequiredText = styled.p`
  color: ${COLORS.RED};
`

export const ServerInput = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${COLORS.WHITE};
  background-color: ${COLORS.GREY};
  color: ${COLORS.WHITE};
  margin: 20px 0;
`

export const Endpoint = styled.h2`
  margin: 40px 0;
  font-size: ${FONT_SIZE.XXLARGE};
`

export const MethodBox = styled.div`
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 30px;
`

export const Method = styled.p<{ method: string }>`
  font-weight: 600;
  font-size: ${FONT_SIZE.XLARGE};
  color: ${({ method }) => getMethodColor(method)};
`

export const CrossSvg = styled.img`
  position: absolute;
  top: 10px;
  right: 20px;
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
