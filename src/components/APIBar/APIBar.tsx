import React, { useEffect, useState } from 'react'

import crossSvg from '../../assets/svg/cross.svg'
import {
  ApiItem,
  Box,
  Container,
  CrossSvg,
  Endpoint,
  LoadingIndicator,
  Method,
  SearchInput,
  Title,
} from './APIBar.styles'

interface APIBarProps {
  showBar: boolean
  onClose: () => void
}

type MethodSpec = Record<string, object>;

type PathsSpec = Record<string, MethodSpec>;

interface OpenApiSpec {
  paths: PathsSpec
}

interface Data {
  open_api_spec: OpenApiSpec
}

const data: Data = {
  open_api_spec: {
    paths: {
      '/user/': { get: {} },
      '/user/{id}': { get: {}, put: {}, delete: {} },
      '/group/': { get: {} },
      '/group/{id}': { get: {}, put: {}, delete: {} },
    },
  },
}

export const APIBar: React.FC<APIBarProps> = ({ showBar, onClose }) => {
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!showBar) return null

  const renderApiItems = () => {
    const apiItems: JSX.Element[] = []

    Object.keys(data.open_api_spec.paths).forEach(endpoint => {
      const methods = data.open_api_spec.paths[endpoint]

      Object.keys(methods).forEach(method => {
        apiItems.push(
          <ApiItem
            key={`${method}-${endpoint}`}
            method={method.toUpperCase()}
            onClick={onClose}
          >
            <Method method={method.toUpperCase()}>
              {method.toUpperCase()}
            </Method>
            <Endpoint>{endpoint}</Endpoint>
          </ApiItem>,
        )
      })
    })

    return apiItems
  }

  return (
    <Container>
      {loading ? (
        <LoadingIndicator />
      ) : (
        <>
          <CrossSvg src={crossSvg} onClick={onClose} />
          <Title>API</Title>
          <SearchInput type='text' placeholder='Search...' />
          <Box>{renderApiItems()}</Box>
        </>
      )}
    </Container>
  )
}
