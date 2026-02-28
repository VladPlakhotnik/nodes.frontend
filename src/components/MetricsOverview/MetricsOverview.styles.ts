import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const MetricsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  border-radius: 10px;
  margin-bottom: 30px;
`

export const MetricCard = styled.div`
  display: flex;
  align-items: center;
  background-color: ${COLORS.WHITE};
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  width: 30%;
`

export const MetricIcon = styled.div`
  font-size: 40px;
  margin-right: 20px;
  color: ${COLORS.GREEN};
`

export const MetricValue = styled.div`
  font-size: ${FONT_SIZE.XXLARGE};
  font-weight: bold;
  color: ${COLORS.BLACK};
`

export const MetricLabel = styled.div`
  font-size: ${FONT_SIZE.SMALL};
  color: ${COLORS.GREY};
  margin-bottom: 5px;
`

export const MetricChange = styled.div`
  font-size: ${FONT_SIZE.SMALL};
  color: ${COLORS.GREY};
  display: flex;
  align-items: center;
`

export const ChangeUp = styled.span`
  color: ${COLORS.GREEN};
  margin-right: 5px;
`

export const ChangeDown = styled.span`
  color: ${COLORS.RED};
  margin-right: 5px;
`

export const ActiveUsers = styled.div`
  margin-top: 10px;
`

export const UserAvatars = styled.div`
  display: flex;
`

export const UserAvatar = styled.img`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  margin-right: 5px;
  border: 2px solid ${COLORS.WHITE};
`
