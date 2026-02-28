import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom'
import { useSetRecoilState } from 'recoil'

import crossSvg from '../../../assets/svg/cross.svg'
import { nodesState } from '../../../atom/nodesState'
import { Box, Container, CrossSvg, Input, Title } from './EditorErd.styles'

interface EditorErdProps {
  data: { name: string; type: string; id: string }
  onClose: () => void
}

export const EditorErd: React.FC<EditorErdProps> = ({ data, onClose }) => {
  const [name, setName] = useState(data.name)

  const setNodes = useSetRecoilState(nodesState)

  useEffect(() => {
    setNodes(nodes =>
      nodes.map(node =>
        node.id === data.id ? { ...node, data: { ...node.data, name } } : node,
      ),
    )
  }, [name, data.id, setNodes])

  return ReactDOM.createPortal(
    <Container onClick={event => event.stopPropagation()}>
      <CrossSvg src={crossSvg} onClick={onClose} />
      <Title>EDIT NODE</Title>
      <Box>
        <p>Name</p>
        <Input
          type='text'
          placeholder='Name'
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </Box>
      <Box>
        <p>Type</p>
        <Input type='text' placeholder='Type' value={data.type} />
      </Box>
    </Container>,
    document.body,
  )
}
