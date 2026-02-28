import React from 'react'
import { useNavigate } from 'react-router-dom'

import srossSvg from '../../assets/svg/cross.svg'
import {
  CrossSvg,
  Modal,
  ModalButton,
  ModalContent,
} from './ProfileModal.styles'

interface ProfileModalProps {
  onClose: () => void
  colorMode: 'dark' | 'light'
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  onClose,
  colorMode,
}) => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    navigate('/')
  }

  return (
    <Modal>
      <ModalContent colorMode={colorMode}>
        <p>Are you sure you want to log out?</p>
        <ModalButton onClick={handleLogout}>Log Out</ModalButton>
      </ModalContent>
      <CrossSvg src={srossSvg} onClick={onClose} />
    </Modal>
  )
}
