import { UseMutationOptions, UseMutationResult, useMutation } from 'react-query'

import {
  SignInRequest,
  SignInResponse,
  SignUpRequest,
  SignUpResponse,
  login,
  signUp,
} from '../../api/auth'

export const useSignIn = (
  options?: UseMutationOptions<SignInResponse, Error, SignInRequest>,
): UseMutationResult<SignInResponse, Error, SignInRequest> =>
  useMutation<SignInResponse, Error, SignInRequest>(login, options)

export const useSignUp = (
  options?: UseMutationOptions<SignUpResponse, Error, SignUpRequest>,
): UseMutationResult<SignUpResponse, Error, SignUpRequest> =>
  useMutation<SignUpResponse, Error, SignUpRequest>(signUp, options)
