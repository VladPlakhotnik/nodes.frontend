import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { Auth } from '../components/Auth'

export const AuthPage: React.FC = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('auth_token')

    if (token) {
      navigate('/dashboard')
    }
  }, [navigate])

  return <Auth />
}
