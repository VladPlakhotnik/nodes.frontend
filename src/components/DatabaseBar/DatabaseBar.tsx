import React, { useEffect, useState } from 'react'

import arrowSvg from '../../assets/svg/arrow.svg'
import crossSvg from '../../assets/svg/cross.svg'
import tableSvg from '../../assets/svg/table.svg'
import {
  AccordionContent,
  AccordionHeader,
  ArrowSvg,
  Container,
  CrossSvg,
  DatabaseTable,
  Item,
  LoadingIndicator,
  NestedContent,
  NestedHeader,
  TableIcon,
} from './DatabaseBar.styles'

interface DatabaseBarProps {
  showBar: boolean
  onClose: () => void
}

interface Table {
  name: string
  columns: string[]
}

interface Data {
  name: string
  description: string
  tables: Table[]
}

const data: Data = {
  name: 'TestDiagram',
  description: 'TestDiagram',
  tables: [
    { name: 'User', columns: [] },
    { name: 'Group', columns: [] },
  ],
}

export const DatabaseBar: React.FC<DatabaseBarProps> = ({
  showBar,
  onClose,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(1)
  const [loading, setLoading] = useState<boolean>(true)
  const [nestedActiveIndex, setNestedActiveIndex] = useState<number | null>(
    data.tables.length - 1,
  )

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!showBar) return null

  const renderNestedAccordion = (id: number, name: string, items: Table[]) => (
    <Item key={id}>
      <NestedHeader
        onClick={() =>
          setNestedActiveIndex(nestedActiveIndex === id ? null : id)
        }
      >
        {name}
        <ArrowSvg src={arrowSvg} rotated={nestedActiveIndex === id} />
      </NestedHeader>
      <NestedContent isOpen={nestedActiveIndex === id}>
        {items.map((item, index) => (
          <DatabaseTable key={index} onClick={onClose}>
            {item.name}
            <TableIcon src={tableSvg} />
          </DatabaseTable>
        ))}
      </NestedContent>
    </Item>
  )

  const renderAccordion = (id: number, name: string, tables: Table[]) => (
    <Item key={id}>
      <AccordionHeader
        onClick={() => setActiveIndex(activeIndex === id ? null : id)}
      >
        {name}
        <ArrowSvg src={arrowSvg} rotated={activeIndex === id} />
      </AccordionHeader>
      <AccordionContent isOpen={activeIndex === id}>
        {renderNestedAccordion(id, name, tables)}
      </AccordionContent>
    </Item>
  )

  return (
    <Container>
      {loading ? (
        <LoadingIndicator />
      ) : (
        <>
          <CrossSvg src={crossSvg} onClick={onClose} />
          {renderAccordion(1, data.name, data.tables)}
        </>
      )}
    </Container>
  )
}
