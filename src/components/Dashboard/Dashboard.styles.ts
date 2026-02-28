import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const DashboardContainer = styled.div`
  display: flex;
  height: 100vh;
  background-color: ${COLORS.GREY};
`

export const Sidebar = styled.div<{ isCollapsed: boolean }>`
  background-color: ${COLORS.WHITE};
  width: ${({ isCollapsed }) => (isCollapsed ? '40px' : '250px')};
  transition: width 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
`

export const Box = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 30px 0 50px 0;

  div {
    background-color: ${COLORS.GREY};
    width: 20px;
    height: 20px;
    border-radius: 5px;
  }
  p {
    color: ${COLORS.BLACK};
    font-size: ${FONT_SIZE.XXLARGE};
    font-weight: 700;
  }
`

export const Svg = styled.img`
  width: 40px;
  height: 40px;
`

export const SidebarItem = styled.div<{ isCollapsed: boolean }>`
  color: ${COLORS.BLACK};
  font-size: ${FONT_SIZE.LARGE};
  margin: 15px 0;
  display: flex;
  padding: ${({ isCollapsed }) => (isCollapsed ? '5px 10px' : '10px 20px')};
  border-radius: 10px;
  align-items: center;
  justify-content: ${({ isCollapsed }) =>
    isCollapsed ? 'center' : 'flex-start'};
  cursor: pointer;

  &:hover {
    background-color: ${COLORS.LAVENDER};
    color: ${COLORS.WHITE};

    img {
      filter: invert(100%);
    }
  }
`

export const MainContent = styled.div`
  flex-grow: 1;
  background-color: #eeeeee;
  padding: 50px 100px;
  color: ${COLORS.BLACK};
`

export const Title = styled.h2`
  font-size: ${FONT_SIZE.XXLARGE};
  margin-bottom: 50px;
`

export const SubscriptionContainer = styled.div<{ isCollapsed: boolean }>`
  background: linear-gradient(135deg, #f0a4ff 0%, ${COLORS.LAVENDER} 100%);
  width: ${({ isCollapsed }) => (isCollapsed ? '0' : '200px')};
  transition: width 0.3s;
  border-radius: 20px;
  padding: 20px;
  text-align: center;
  color: ${COLORS.WHITE};
  margin-top: auto;
`

export const SubscriptionText = styled.p`
  font-size: ${FONT_SIZE.MEDIUM};
  margin-bottom: 20px;
`

export const SubscriptionButton = styled.button`
  background-color: ${COLORS.WHITE};
  color: ${COLORS.LAVENDER};
  padding: 10px 20px;
  border-radius: 20px;
  font-size: ${FONT_SIZE.MEDIUM};
  border: none;
  cursor: pointer;

  &:hover {
    background-color: #e0d8ff;
  }
`

export const UserProfileContainer = styled.div<{ isCollapsed: boolean }>`
  cursor: pointer;
  width: 200px;
  transition: width 0.3s;
  display: flex;
  align-items: center;
  padding: ${({ isCollapsed }) => (isCollapsed ? '10px' : '20px')};
  background-color: ${COLORS.WHITE};
  border-radius: 10px;
  margin-bottom: 20px;
  justify-content: center;
`

export const Avatar = styled.img<{ isCollapsed: boolean }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: ${({ isCollapsed }) => (isCollapsed ? '0' : '15px')};
`

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`

export const UserName = styled.div`
  font-size: ${FONT_SIZE.MEDIUM};
  font-weight: bold;
  color: ${COLORS.BLACK};
`

export const UserRole = styled.div`
  font-size: ${FONT_SIZE.SMALL};
  color: ${COLORS.GREY};
`

export const DropdownIcon = styled.div`
  margin-left: 20px;
  color: ${COLORS.BLACK};
`
