import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: 'https://techsnocode-api.lowersilesians.com/v1',
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface SignInRequest {
  email: string
  password: string
}

export interface SignInResponse {
  auth_token: string
  token_type: string
}

export interface SignUpRequest {
  email: string
  name: string
  phone: string
  company_name: string
  password: string
  password_confirmation: string
}

export interface SignUpResponse {
  detail: string
  meta: Record<string, unknown>
}

interface AuthCheckResponse {
  isValid: boolean
  user: {
    id: string
    email: string
    name: string
  }
}

export const login = async (
  credentials: SignInRequest,
): Promise<SignInResponse> => {
  try {
    const response = await axiosInstance.post<SignInResponse>(
      '/auth/signin',
      credentials,
    )

    return response.data
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const errorMessage =
        typeof error.response.data === 'string'
          ? error.response.data
          : 'An error occurred during login'

      throw new Error(errorMessage)
    } else if (error instanceof Error) {
      throw new Error(error.message)
    } else {
      throw new Error('An unknown error occurred during login')
    }
  }
}

export const authorize = async (token: string): Promise<AuthCheckResponse> => {
  try {
    const response = await axiosInstance.get<AuthCheckResponse>(
      '/auth/validate',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )

    return response.data
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const errorMessage =
        typeof error.response.data === 'string'
          ? error.response.data
          : 'An error occurred during authorization'

      throw new Error(errorMessage)
    } else if (error instanceof Error) {
      throw new Error(error.message)
    } else {
      throw new Error('An unknown error occurred during authorization')
    }
  }
}

export const signUp = async (
  userData: SignUpRequest,
): Promise<SignUpResponse> => {
  try {
    const response = await axiosInstance.post<SignUpResponse>(
      '/auth/signup',
      userData,
    )

    return response.data
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const errorMessage =
        typeof error.response.data === 'string'
          ? error.response.data
          : 'An error occurred during registration'

      throw new Error(errorMessage)
    } else if (error instanceof Error) {
      throw new Error(error.message)
    } else {
      throw new Error('An unknown error occurred during registration')
    }
  }
}
