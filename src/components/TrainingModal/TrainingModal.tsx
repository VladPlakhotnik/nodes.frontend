import React from 'react'

import {
  Button,
  GifText,
  ModalBackDrop,
  ModalContent,
  Title,
} from './TrainingModal.styles'

interface TrainingModalProps {
  onClose: () => void
}

export const TrainingModal: React.FC<TrainingModalProps> = ({ onClose }) => {
  return (
    <ModalBackDrop>
      <ModalContent>
        <Title>Quick training</Title>
        <GifText>GIF</GifText>
        <Button onClick={onClose}>OK</Button>
      </ModalContent>
    </ModalBackDrop>
  )
}
