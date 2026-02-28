import { styled } from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const DndFlowContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
`

export const ReactFlowWrapper = styled.div`
  flex-grow: 1;
  height: 100%;
  position: relative;
`

export const EmptyStateMessage = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: ${FONT_SIZE.XXLARGE};
  color: ${COLORS.WHITE};
  pointer-events: none;
  z-index: 10;
`
