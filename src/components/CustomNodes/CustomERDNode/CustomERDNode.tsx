import type { HandleType, NodeProps } from '@xyflow/react'
import { Handle, Position } from '@xyflow/react'
import React from 'react'

import { useModalManager } from '../../../atom/editorState'
import { EditorErd } from '../../EditorBar'
import { Container, Title } from './CustomERDNode.styles'

interface CustomNodeProps extends NodeProps {
  data: {
    name: string
    id: string
    type: HandleType
    position: Position
  }
}

export const CustomERDNode: React.FC<CustomNodeProps> = ({ data }) => {
  const { isModalOpen, closeModal, openModal } = useModalManager()

  const handleEditor = () => openModal(data.id)

  return (
    <Container onClick={handleEditor}>
      <Title>{data.name}</Title>
      <Handle type={data.type} position={data.position} />
      {isModalOpen(data.id) && <EditorErd data={data} onClose={closeModal} />}
    </Container>
  )
}
