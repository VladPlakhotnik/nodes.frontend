import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  position: fixed;
  top: 28%;
  left: 20px;
  width: 300px;
  background-color: ${COLORS.GREY};
  border-radius: 20px;
  padding: 20px;
  padding-top: 0;
  color: ${COLORS.WHITE};
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 450px;
`

export const Title = styled.div`
  display: flex;
  align-items: center;
  align-items: center;
  font-size: ${FONT_SIZE.XXLARGE};
  margin: 10px 0 40px 0;
`

export const CrossSvg = styled.img`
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

export const ErdIcon = styled.img`
  width: 30px;
  height: 30px;
`

export const LoadingIndicator = styled.div`
  margin-top: 205px;
  color: ${COLORS.WHITE};
  width: 4px;
  aspect-ratio: 1;
  border-radius: 50%;
  box-shadow: 19px 0 0 7px, 38px 0 0 3px, 57px 0 0 0;
  transform: translateX(-38px);
  animation: l21 0.5s infinite alternate linear;

  @keyframes l21 {
    50% {
      box-shadow: 19px 0 0 3px, 38px 0 0 7px, 57px 0 0 3px;
    }
    100% {
      box-shadow: 19px 0 0 0, 38px 0 0 3px, 57px 0 0 7px;
    }
  }
`

export const ErdItem = styled.div`
  cursor: pointer;
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin: 10px 0;
  width: 300px;
  height: 100px;
  border-radius: 20px;
  border: 1px solid ${COLORS.WHITE};

  &:hover {
    opacity: 0.7;
  }
`

export const ErdText = styled.p`
  font-size: ${FONT_SIZE.XLARGE};
`
