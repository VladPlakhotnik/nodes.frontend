import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  position: fixed;
  top: 20px;
  left: 20px;
  width: 350px;
  height: 65px;
  background-color: ${COLORS.GREY};
  border-radius: 20px;
  z-index: 99;

  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
`

export const Logo = styled.div`
  color: ${COLORS.WHITE};
  font-size: ${FONT_SIZE.XXLARGE};
  font-weight: 600;
  border-right: 2px solid ${COLORS.WHITE};
  padding-right: 25px;
`

export const ProjectName = styled.div`
  color: ${COLORS.WHITE};
  font-size: ${FONT_SIZE.XLARGE};
  font-weight: 500;
`

export const Img = styled.img`
  cursor: pointer;
  width: 40px;
  height: 40px;
  transform: rotate(180deg);
`
