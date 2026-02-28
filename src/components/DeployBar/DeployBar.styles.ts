import styled from 'styled-components'

import { COLORS } from '../../styles/theme'

export const Container = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  width: 250px;
  height: 65px;
  background-color: ${COLORS.GREY};
  border-radius: 20px;
  z-index: 99;

  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 0 20px;
`

export const DeployButton = styled.div`
  border-radius: 20px;
  cursor: pointer;
  background-color: ${COLORS.GREY};
  border: 2px solid ${COLORS.WHITE};
  padding: 5px 25px;
  text-align: center;
  color: ${COLORS.WHITE};
  transition: color 0.3s ease, background-color 0.3s ease;

  &:hover {
    background-color: ${COLORS.WHITE};
    color: ${COLORS.GREY};
  }
`

export const Settings = styled.img`
  cursor: pointer;
  width: 40px;
  height: 40px;
  transform: rotate(0deg);
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(90deg);
  }
`

export const Profile = styled.img`
  cursor: pointer;
  width: 30px;
  height: 30px;
  transform: rotate(0deg);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
`
