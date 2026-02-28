import type { NodeProps } from '@xyflow/react'
import { Handle, Position } from '@xyflow/react'
import React from 'react'

import { Container, Label, Title } from './CustomTableNode.styles'

interface CustomNodeProps extends NodeProps {
  data: {
    name: string
    table: string[]
  }
}

export const CustomTableNode: React.FC<CustomNodeProps> = ({ data }) => {
  return (
    <Container>
      <Title>TABLE</Title>
      <Label>{data.name}</Label>
      <Handle type='source' position={Position.Bottom} />
    </Container>
  )
}
