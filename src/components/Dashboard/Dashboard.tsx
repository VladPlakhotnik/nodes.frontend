import React, { useState } from 'react'

import profileImg from '../../assets/img/profile.webp'
import dashboardSvg from '../../assets/svg/dashboard.svg'
import { MetricsOverview } from '../MetricsOverview'
import { ProfileModal } from '../ProfileModal'
import { ProjectsList } from '../ProjectsList'
import {
  Avatar,
  Box,
  DashboardContainer,
  Logo,
  MainContent,
  Sidebar,
  SidebarItem,
  SubscriptionButton,
  SubscriptionContainer,
  SubscriptionText,
  Svg,
  Title,
  UserInfo,
  UserName,
  UserProfileContainer,
  UserRole,
} from './Dashboard.styles'

export const Dashboard: React.FC = () => {
  const [isCollapsed, setCollapsed] = useState(true)
  const [showProfileModal, setProfileModal] = useState(false)

  const toggleProfileModal = () => setProfileModal(prev => !prev)

  return (
    <DashboardContainer>
      <Sidebar
        isCollapsed={isCollapsed}
        onMouseEnter={() => setCollapsed(false)}
        onMouseLeave={() => setCollapsed(true)}
      >
        <Box>
          <Logo>
            <div />
            {!isCollapsed && <p>TNC</p>}
          </Logo>
          <SidebarItem isCollapsed={isCollapsed}>
            <Svg src={dashboardSvg} />
            {!isCollapsed && 'Dashboard'}
          </SidebarItem>
        </Box>
        {!isCollapsed && (
          <SubscriptionContainer isCollapsed={isCollapsed}>
            <SubscriptionText>
              Upgrade to <strong>PRO</strong> to get access to all Features!
            </SubscriptionText>
            <SubscriptionButton>Get Pro Now!</SubscriptionButton>
          </SubscriptionContainer>
        )}
        <UserProfileContainer
          isCollapsed={isCollapsed}
          onClick={toggleProfileModal}
        >
          <Avatar src={profileImg} alt='User img' isCollapsed={isCollapsed} />
          {!isCollapsed && (
            <>
              <UserInfo>
                <UserName>Ivan</UserName>
                <UserRole>Project Manager</UserRole>
              </UserInfo>
            </>
          )}
        </UserProfileContainer>
      </Sidebar>
      <MainContent>
        <Title>Hello Ivan 👋🏼,</Title>
        <MetricsOverview />
        <ProjectsList />
      </MainContent>

      {showProfileModal && (
        <ProfileModal onClose={toggleProfileModal} colorMode='light' />
      )}
    </DashboardContainer>
  )
}
