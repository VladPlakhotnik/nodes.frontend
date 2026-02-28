import styled from 'styled-components'

import { COLORS } from '../../styles/theme'

export const Container = styled.div`
  position: fixed;
  top: 40%;
  left: 20px;
  width: 10px;
  height: 300px;
  background-color: ${COLORS.GREY};
  border-radius: 20px;
  z-index: 99;

  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  padding: 0 40px;
`

export const Box = styled.div`
  padding: 10px;
  cursor: pointer;
  border-radius: 20px;
  position: relative;

  &:hover {
    background-color: ${COLORS.LAVENDER};

    & > div {
      display: flex;
      transform: translateX(0);
    }
  }

  display: flex;
  justify-content: center;
  align-items: center;
`

export const ToolSvg = styled.img`
  width: 40px;
  height: 40px;
`

export const ToolSvgDisabled = styled(ToolSvg)`
  opacity: 0.2;
`

export const Tooltip = styled.div`
  display: none;
  transform: translateX(-20px);
  transition: opacity 0.3s ease, transform 0.3s ease;
  position: absolute;
  left: 100px;
  background-color: ${COLORS.LIGHT_GREY};
  color: ${COLORS.WHITE};
  padding: 5px 15px;
  border-radius: 20px;
  z-index: 99;
  justify-content: space-around;
  align-items: center;

  &:before {
    content: '';
    position: absolute;
    top: 50%;
    left: -10px;
    transform: translateY(-50%);
    width: 0;
    height: 0;
    border-top: 10px solid transparent;
    border-bottom: 10px solid transparent;
    border-right: 10px solid ${COLORS.LIGHT_GREY};
  }

  p {
    padding: 10px 20px 10px 10px;
  }

  span {
    background-color: ${COLORS.LAVENDER};
    border-radius: 5px;
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
`
