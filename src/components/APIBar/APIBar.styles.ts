import styled from 'styled-components'

import { getMethodColor } from '../../helpers'
import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  position: fixed;
  top: 12%;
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
  min-height: 750px;
`

export const Title = styled.div`
  display: flex;
  align-items: center;
  align-items: center;
  font-size: ${FONT_SIZE.XXLARGE};
  margin: 10px 0 20px 0;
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

export const LoadingIndicator = styled.div`
  margin-top: 375px;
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

export const SearchInput = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${COLORS.WHITE};
  background-color: ${COLORS.GREY};
  color: ${COLORS.WHITE};
`

export const ApiItem = styled.div<{ method: string }>`
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 10px 0;
  width: 300px;
  height: 50px;
  border-radius: 20px;
  border: ${({ method }) => `1px solid ${getMethodColor(method)}`};

  &:hover {
    opacity: 0.7;
  }
`

export const Box = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`

export const Method = styled.div<{ method: string }>`
  font-weight: 600;
  background-color: ${({ method }) => getMethodColor(method)};
  border-radius: 20px;
  width: 100px;
  height: 100%;

  display: flex;
  justify-content: center;
  align-items: center;
`

export const Endpoint = styled.span`
  margin-right: 20px;
`
