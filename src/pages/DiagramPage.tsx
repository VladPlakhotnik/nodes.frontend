import { styled } from 'styled-components'

import { DiagramWrapper } from '../components/Diagram'
import { ToolBar } from '../components/ToolBar'

const Wrapper = styled.div`
  width: 100%;
  height: 100vh;
`

export const DiagramPage: React.FC = () => {
  return (
    <Wrapper>
      <ToolBar />
      <DiagramWrapper />
    </Wrapper>
  )
}
