/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  AuthPageContainer,
  Button,
  ErrorMessage,
  Input,
  InputRow,
  LeftPanel,
  RightPanel,
  Title,
  ToggleText,
} from './Auth.styles'
import { EmailVerification } from './EmailVerification/EmailVerification'
import { useSignIn, useSignUp } from './queries'

export const Auth: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [isVerification, setIsVerification] = useState(false)

  const navigate = useNavigate()
  const {
    mutate: signIn,
    isLoading: isSigningIn,
    isError: isSignInError,
    error: signInError,
  } = useSignIn({
    onSuccess: data => {
      localStorage.setItem('auth_token', data.auth_token)
      navigate('/dashboard')
    },
  })
  const {
    mutate: signUp,
    isLoading: isSigningUp,
    isError: isSignUpError,
    error: signUpError,
  } = useSignUp({
    onSuccess: () => setIsVerification(true),
  })

  const isLoading = isSigningIn ?? isSigningUp
  const isError = isSignInError ?? isSignUpError
  const error = signInError ?? signUpError

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (isSignUp) {
      signUp({
        email,
        name: username,
        phone,
        company_name: companyName,
        password,
        password_confirmation: passwordConfirmation,
      })
    } else {
      signIn({ email, password })
    }
  }

  const toggleAuthMode = () => setIsSignUp(!isSignUp)

  return (
    <AuthPageContainer>
      <LeftPanel>
        <h1>Techs no code</h1>
        <p>Lorem ipsum dolor sit amet, consectetur.</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum
          condimentum erat rhoncus.
        </p>
      </LeftPanel>
      <RightPanel onSubmit={handleSubmit}>
        {isVerification ? (
          <EmailVerification email={email} />
        ) : (
          <>
            <Title>{isSignUp ? 'Join now' : 'Welcome Back!'}</Title>
            {isSignUp ? (
              <>
                <InputRow>
                  <Input
                    type='text'
                    placeholder='Username'
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                  />
                  <Input
                    type='text'
                    placeholder='Phone'
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                </InputRow>
                <InputRow>
                  <Input
                    type='text'
                    placeholder='Company Name'
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    required
                  />
                  <Input
                    type='email'
                    placeholder='Email'
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </InputRow>
                <Input
                  type='password'
                  placeholder='Password'
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <Input
                  type='password'
                  placeholder='Confirm Password'
                  value={passwordConfirmation}
                  onChange={e => setPasswordConfirmation(e.target.value)}
                  required
                />
              </>
            ) : (
              <>
                <Input
                  type='email'
                  placeholder='Email'
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <Input
                  type='password'
                  placeholder='Password'
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </>
            )}
            <Button type='submit' disabled={isLoading}>
              {isLoading ? 'Loading...' : isSignUp ? 'SIGN UP' : 'LOG IN'}
            </Button>
            {isError && <ErrorMessage>Error: {error?.message}</ErrorMessage>}
            <ToggleText>
              {isSignUp ? (
                <>
                  <p>Own an account?</p>
                  <span onClick={toggleAuthMode}>LOGIN</span>
                </>
              ) : (
                <>
                  <p>Dont have an account?</p>
                  <span onClick={toggleAuthMode}>JOIN NOW</span>
                </>
              )}
            </ToggleText>
          </>
        )}
      </RightPanel>
    </AuthPageContainer>
  )
}
