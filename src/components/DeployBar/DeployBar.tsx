import { useState } from 'react'

import profileSvg from '../../assets/svg/profile.svg'
import settingSvg from '../../assets/svg/setting.svg'
import { ProfileModal } from '../ProfileModal'
import { SettingsModal } from '../SettingsModal'
import { Container, DeployButton, Profile, Settings } from './DeployBar.styles'

interface DeployBarProps {
  onClick: () => void
}

export const DeployBar: React.FC<DeployBarProps> = ({ onClick }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  return (
    <Container>
      <Settings
        src={settingSvg}
        onClick={() => setIsSettingsOpen(!isSettingsOpen)}
      />
      <Profile
        src={profileSvg}
        onClick={() => setIsProfileOpen(!isProfileOpen)}
      />
      <DeployButton onClick={onClick}>DEPLOY</DeployButton>
      {isSettingsOpen && <SettingsModal />}
      {isProfileOpen && (
        <ProfileModal
          onClose={() => setIsProfileOpen(!isProfileOpen)}
          colorMode='dark'
        />
      )}
    </Container>
  )
}
