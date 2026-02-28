import styled from 'styled-components'

import { COLORS } from '../../styles/theme'

export const Container = styled.div`
  position: absolute;
  width: 150px;
  height: 150px;
  top: 80px;
  left: 0;

  border-radius: 20px;

  background-color: ${COLORS.GREY};

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
`

export const Setting = styled.div``
