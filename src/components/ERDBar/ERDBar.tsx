import React, { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

import crossSvg from '../../assets/svg/cross.svg'
import tableSvg from '../../assets/svg/table.svg'
import {
  Container,
  CrossSvg,
  ErdIcon,
  ErdItem,
  ErdText,
  LoadingIndicator,
  Title,
} from './ERDBar.styles'

interface ERDBarProps {
  showBar: boolean
  onClose: () => void
}

interface ERD {
  name: string
  type: string
}

export const ERDBar: React.FC<ERDBarProps> = ({ showBar, onClose }) => {
  const [loading, setLoading] = useState(true)

  const onDragStart = (event: React.DragEvent, nodeType: ERD) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({
        type: 'customErd',
        data: {
          ...nodeType,
          id: uuidv4(),
        },
      }),
    )
    event.dataTransfer.effectAllowed = 'move'
  }

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!showBar) return null

  const data = [
    {
      name: 'Example Source',
      position: 'bottom',
      type: 'source',
    },
    {
      name: 'Example Target',
      position: 'top',
      type: 'target',
    },
  ]

  return (
    <Container>
      {loading ? (
        <LoadingIndicator />
      ) : (
        <>
          <CrossSvg src={crossSvg} onClick={onClose} />
          <Title>ERD Elements</Title>
          {data.map((item, idx) => (
            <ErdItem
              onDragStart={event => onDragStart(event, item)}
              draggable
              key={idx}
            >
              <ErdText>ERD {item.type}</ErdText>
              <ErdIcon src={tableSvg} />
            </ErdItem>
          ))}
        </>
      )}
    </Container>
  )
}
