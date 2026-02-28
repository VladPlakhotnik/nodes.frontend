import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  position: fixed;
  top: 30%;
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
  min-height: 400px;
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

export const Item = styled.div`
  width: 100%;
  margin-bottom: 10px;

  p {
    font-weight: 600;
    margin-bottom: 10px;
  }

  div {
    margin-bottom: 5px;
  }
`

export const AccordionHeader = styled.div`
  cursor: pointer;
  font-weight: 600;
  padding: 15px;
  font-size: ${FONT_SIZE.LARGE};
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 20px;

  &:hover {
    background-color: ${COLORS.LAVENDER};
  }
`

export const AccordionContent = styled.div<{ isOpen: boolean }>`
  max-height: ${({ isOpen }) => (isOpen ? '500px' : '0')};
  overflow: hidden;
  transition: max-height 0.3s ease, opacity 0.3s ease;
  //padding: ${({ isOpen }) => (isOpen ? '10px 0' : '10px 0')};
  padding: 10px 0;
`

export const NestedHeader = styled.div`
  cursor: pointer;
  font-weight: 600;
  padding: 10px;
  padding-right: 15px;
  font-size: ${FONT_SIZE.MEDIUM};
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 15px;
  margin-left: 20px;

  &:hover {
    background-color: ${COLORS.LAVENDER};
  }
`

export const DatabaseItem = styled.div`
  padding: 10px 30px;
  font-weight: 600;
`

export const DatabaseTable = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  padding: 15px 15px;
  border-radius: 10px;

  &:hover {
    background-color: ${COLORS.LIGHT_GREY};
  }
`

export const TableIcon = styled.img`
  width: 30px;
  height: 30px;
`

export const NestedContent = styled.div<{ isOpen: boolean }>`
  max-height: ${({ isOpen }) => (isOpen ? '300px' : '0')};
  overflow: hidden;
  transition: max-height 0.3s ease, opacity 0.3s ease;
  //padding: ${({ isOpen }) => (isOpen ? '0 20px' : '0 20px')};
  padding: 0 20px;
  margin-left: 20px;
`

export const ArrowSvg = styled.img<{ rotated: boolean }>`
  width: 25px;
  height: 25px;
  transition: transform 0.3s ease;
  transform: ${({ rotated }) => (rotated ? 'rotate(90deg)' : 'rotate(0deg)')};
`

export const LoadingIndicator = styled.div`
  margin-top: 200px;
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
