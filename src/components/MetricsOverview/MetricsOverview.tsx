import React from 'react'

import {
  ChangeDown,
  ChangeUp,
  MetricCard,
  MetricChange,
  MetricIcon,
  MetricLabel,
  MetricValue,
  MetricsContainer,
} from './MetricsOverview.styles'

export const MetricsOverview: React.FC = () => {
  return (
    <MetricsContainer>
      <MetricCard>
        <MetricIcon>👥</MetricIcon>
        <div>
          <MetricLabel>Total Customers</MetricLabel>
          <MetricValue>5,423</MetricValue>
          <MetricChange>
            <ChangeUp>▲ 16%</ChangeUp> this month
          </MetricChange>
        </div>
      </MetricCard>
      <MetricCard>
        <MetricIcon>👤</MetricIcon>
        <div>
          <MetricLabel>Members</MetricLabel>
          <MetricValue>1,893</MetricValue>
          <MetricChange>
            <ChangeDown>▼ 1%</ChangeDown> this month
          </MetricChange>
        </div>
      </MetricCard>
      <MetricCard>
        <MetricIcon>💻</MetricIcon>
        <div>
          <MetricLabel>Projects</MetricLabel>
          <MetricValue>189</MetricValue>
          <MetricChange>
            <ChangeUp>▲ 123%</ChangeUp> this month
          </MetricChange>
        </div>
      </MetricCard>
    </MetricsContainer>
  )
}
