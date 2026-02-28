import styled from 'styled-components'

import { COLORS } from '../../../styles/theme'

export const VerificationContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  color: ${COLORS.GREY};
`

export const Title = styled.h1`
  font-size: 24px;
  margin-bottom: 10px;
`

export const Description = styled.p`
  font-size: 16px;
  margin-bottom: 20px;
  text-align: center;
  max-width: 400px;
`

export const EmailDisplay = styled.p`
  font-weight: bold;
  margin-bottom: 20px;
`

export const Button = styled.button`
  background-color: ${COLORS.LAVENDER};
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
`

export const EmailSvg = styled.img`
  width: 50px;
  height: 50px;
`

export const VerificationMessage = styled.p`
  margin-top: 20px;
  color: ${COLORS.GREY};
  font-size: 14px;
`

export const LinkText = styled.a`
  color: ${COLORS.LAVENDER};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`
