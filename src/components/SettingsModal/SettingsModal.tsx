import React from 'react'

import { Container, Setting } from './SettingsModal.styles'

export const SettingsModal: React.FC = () => {
  return (
    <Container>
      <Setting>Setting 1</Setting>
      <Setting>Setting 2</Setting>
    </Container>
  )
}
