import React from 'react'
import ReactDOM from 'react-dom'

import crossSvg from '../../assets/svg/cross.svg'
import {
  Container,
  CrossSvg,
  Endpoint,
  InfoBox,
  Method,
  MethodBox,
  ModalContent,
  ModalOverlay,
  PathVariables,
  RequiredText,
  ServerInput,
  Title,
  Title2,
  Variable,
  VariableBox,
} from './APIModal.styles'

interface APIModalProps {
  isOpen: boolean
  onRequestClose: () => void
  data: {
    status: number
    method: string
    endpoint: string
  }
}

export const APIModal: React.FC<APIModalProps> = ({
  isOpen,
  onRequestClose,
  data,
}) => {
  if (!isOpen) return null

  return ReactDOM.createPortal(
    <ModalOverlay onClick={onRequestClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <CrossSvg src={crossSvg} onClick={onRequestClose} />
        <Container>
          <Title>Example API</Title>
          <InfoBox>
            <div>Version 1.0.0</div>
            <div>Description</div>
          </InfoBox>
          <Title2>Server:</Title2>
          <ServerInput type='text' placeholder={data.endpoint} />
          <Endpoint>{data.endpoint}</Endpoint>
          <MethodBox>
            <Method method={data.method}>{data.method}</Method>
            <strong>Get item details from the database</strong>
          </MethodBox>
          <ServerInput type='text' placeholder={data.endpoint} />
          <PathVariables>Path variables</PathVariables>
          <div>
            <VariableBox>
              <Variable>itemId:</Variable>
              <p>integer</p>
              <RequiredText>required</RequiredText>
            </VariableBox>
            default: 1657, minimum: 0, exclusiveMinimum: false, maximum: 20000
          </div>
        </Container>
      </ModalContent>
    </ModalOverlay>,
    document.body,
  )
}
