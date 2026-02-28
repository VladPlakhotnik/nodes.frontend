import styled from 'styled-components'

import { getMethodColor } from '../../../helpers'
import { COLORS, FONT_SIZE } from '../../../styles/theme'

export const Container = styled.div`
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 150px;
  height: 100px;
  align-items: center;
  border: 1px solid ${COLORS.LIGHT_GREY};
  border-radius: 10px;
  padding: 10px 10px;
  background-color: ${COLORS.GREY};
  color: ${COLORS.WHITE};
  font-size: ${FONT_SIZE.SMALL};
`
export const Title = styled.div`
  font-size: ${FONT_SIZE.MEDIUM};
  font-weight: 600;
  width: 100%;
  text-align: center;
  border-bottom: 1px solid ${COLORS.WHITE};
`

export const StatusRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 100%;
  margin-bottom: 5px;
  border-bottom: 1px solid ${COLORS.WHITE};
`

export const StatusCircle = styled.div<{ method: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${({ method }) => getMethodColor(method)};
`

export const Method = styled.div`
  font-weight: 500;
  margin-left: 10px;
  border-left: 1px solid ${COLORS.WHITE};
  padding-left: 10px;
`

export const Endpoint = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
`

export const EndpointText = styled.div`
  margin-right: 5px;
`

export const IconBox = styled.div`
  width: 30px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${COLORS.LAVENDER};
  }
`

export const Icon = styled.img`
  width: 16px;
  height: 16px;
`
