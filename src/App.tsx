import React from 'react'
import { Route, Routes } from 'react-router'

import { AuthPage, DashboardPage, DiagramPage } from './pages'

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path='/' element={<AuthPage />} />
      <Route path='/dashboard' element={<DashboardPage />} />
      <Route path='/diagram/:id' element={<DiagramPage />} />
    </Routes>
  )
}
