import type { Edge } from '@xyflow/react'
import React, { ChangeEvent, useEffect, useState } from 'react'
import ReactDOM from 'react-dom'
import { useSetRecoilState } from 'recoil'

import crossSvg from '../../../assets/svg/cross.svg'
import { edgesState } from '../../../atom/edgesState'
import { useModalManager } from '../../../atom/editorState'
import { Select } from '../../Select'
import { Box, Container, CrossSvg, Title } from './EditorFlow.styles'

interface EdgeEditorProps {
  data: Edge | null
}

export const EditorFlow: React.FC<EdgeEditorProps> = ({ data }) => {
  const [type, setType] = useState(data?.type ?? 'many_to_many')
  const { closeModal } = useModalManager()

  const setEdges = useSetRecoilState(edgesState)

  const typeFlowOptions = [
    { value: 'many_to_many', label: 'Many to Many' },
    { value: '1_to_many', label: '1 to Many' },
    { value: 'many_to_1', label: 'Many to 1' },
    { value: '1_to_1', label: '1 to 1' },
  ]

  useEffect(() => {
    setEdges(edges =>
      edges.map(edge =>
        edge.id === data?.id ? { ...edge, data: { ...edge.data, type } } : edge,
      ),
    )
  }, [type, data?.id, setEdges])

  const handleTypeFlow = (e: ChangeEvent<HTMLSelectElement>) => {
    setType(e.target.value)
  }

  return ReactDOM.createPortal(
    <Container onClick={e => e.stopPropagation()}>
      <CrossSvg src={crossSvg} onClick={closeModal} />
      <Title>EDIT EDGE</Title>
      <Box>
        <Select
          label='Type'
          options={typeFlowOptions}
          value={type}
          onChange={handleTypeFlow}
          themeType='dark'
        />
      </Box>
    </Container>,
    document.body,
  )
}
