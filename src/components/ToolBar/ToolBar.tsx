import React, { useState } from 'react'

import apiSvg from '../../assets/svg/api.svg'
import databaseSvg from '../../assets/svg/database.svg'
import nodeSvg from '../../assets/svg/node.svg'
import { APIBar } from '../APIBar'
import { DatabaseBar } from '../DatabaseBar'
import { ERDBar } from '../ERDBar'
import { Box, Container, ToolSvg, Tooltip } from './ToolBar.styles'

export const ToolBar: React.FC = () => {
  const [showDatabaseBar, setShowDatabaseBar] = useState(false)
  const [showApiBar, setShowApiBar] = useState(false)
  const [showErdBar, setShowErdBar] = useState(false)

  const toggleDatabaseBar = () => {
    setShowDatabaseBar(prev => !prev)
  }

  const toggleApiBar = () => {
    setShowApiBar(prev => !prev)
  }

  const toggleErdBar = () => {
    setShowErdBar(prev => !prev)
  }

  const closeDatabaseBar = () => setShowDatabaseBar(false)
  const closeApiBar = () => setShowApiBar(false)
  const closeErdBar = () => setShowErdBar(false)

  // useEffect(() => {
  //   const handleKeyDown = (event: KeyboardEvent): void => {
  //     if (event.key.toLowerCase() === 'd') {
  //       toggleDatabaseBar()
  //     } else if (event.key.toLowerCase() === 'a') {
  //       toggleApiBar()
  //     }
  //   }

  //   window.addEventListener('keydown', handleKeyDown)

  //   return () => window.removeEventListener('keydown', handleKeyDown)
  // }, [])

  return (
    <>
      <Container>
        <Box onClick={toggleErdBar}>
          <ToolSvg src={nodeSvg} />
          <Tooltip>
            <p>NODE</p>
            <span>N</span>
          </Tooltip>
        </Box>
        <Box onClick={toggleDatabaseBar}>
          <ToolSvg src={databaseSvg} />
          <Tooltip>
            <p>DATABASE</p>
            <span>D</span>
          </Tooltip>
        </Box>
        <Box onClick={toggleApiBar}>
          <ToolSvg src={apiSvg} />
          <Tooltip>
            <p>API</p>
            <span>A</span>
          </Tooltip>
        </Box>
      </Container>
      {showDatabaseBar && (
        <DatabaseBar showBar={showDatabaseBar} onClose={closeDatabaseBar} />
      )}
      {showApiBar && <APIBar showBar={showApiBar} onClose={closeApiBar} />}
      {showErdBar && <ERDBar showBar={showErdBar} onClose={closeErdBar} />}
    </>
  )
}
