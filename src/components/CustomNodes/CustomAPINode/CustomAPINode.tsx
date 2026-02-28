import type { NodeProps } from '@xyflow/react'
import { Handle, Position } from '@xyflow/react'
import React, { useState } from 'react'

import docsSvg from '../../../assets/svg/docs.svg'
import { APIModal } from '../../APIModal'
import {
  Container,
  Endpoint,
  EndpointText,
  Icon,
  IconBox,
  Method,
  StatusCircle,
  StatusRow,
  Title,
} from './CustomAPINode.styles'

interface CustomNodeProps extends NodeProps {
  data: {
    status: number
    method: string
    endpoint: string
  }
}

export const CustomAPINode: React.FC<CustomNodeProps> = ({ data }) => {
  const [modalIsOpen, setModalIsOpen] = useState(false)

  const openModal = () => setModalIsOpen(true)

  const closeModal = () => setModalIsOpen(false)

  return (
    <Container>
      <Title>API</Title>
      <StatusRow>
        <StatusCircle method={data.method} />
        <div>{data.status}</div>
        <Method>{data.method}</Method>
      </StatusRow>
      <Endpoint>
        <EndpointText>{data.endpoint}</EndpointText>
        <IconBox onClick={openModal}>
          <Icon src={docsSvg} />
        </IconBox>
      </Endpoint>
      <Handle type='target' position={Position.Top} />
      <APIModal isOpen={modalIsOpen} onRequestClose={closeModal} data={data} />
    </Container>
  )
}
