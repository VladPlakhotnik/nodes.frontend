import React from 'react'

import emailSvg from '../../../assets/svg/email.svg'
import {
  Button,
  Description,
  EmailDisplay,
  EmailSvg,
  LinkText,
  Title,
  VerificationContainer,
  VerificationMessage,
} from './EmailVerification.styles'

interface EmailVerificationProps {
  email: string
}

export const EmailVerification: React.FC<EmailVerificationProps> = ({
  email,
}) => {
  return (
    <VerificationContainer>
      <EmailSvg
        src={emailSvg}
        alt='Email Verification'
        style={{ marginBottom: '20px' }}
      />
      <Title>Verify your email address</Title>
      <Description>
        You’ve entered <EmailDisplay>{email}</EmailDisplay> as the email address
        for your account. Please verify this email address by clicking the
        button below.
      </Description>
      <Button>Verify your email</Button>
      <VerificationMessage>
        Or copy and paste this link into your browser:
        <LinkText href='#'> https://www.yourwebsite.com/verify/abc123</LinkText>
      </VerificationMessage>
    </VerificationContainer>
  )
}
