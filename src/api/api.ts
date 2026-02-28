import axios, { AxiosRequestConfig } from 'axios'

const axiosInstance = axios.create({
  baseURL: 'https://techsnocode-api.lowersilesians.com/v1',
  headers: {
    'Content-Type': 'application/json',
  },
})

axiosInstance.interceptors.request.use(
  config => {
    const token = localStorage.getItem('auth_token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  error => {
    return Promise.reject(error)
  },
)

interface RequestParams<T = Record<string, unknown>> {
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  url: string
  params?: Record<string, unknown>
  data?: T
}

export const sendRequest = async <TResponse, TData = unknown>({
  method,
  url,
  params = {},
  data = {} as TData,
}: RequestParams<TData>): Promise<TResponse> => {
  const config: AxiosRequestConfig = {
    method,
    url,
    params,
    data,
  }

  try {
    const response = await axiosInstance.request<TResponse>(config)

    return response.data
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response) {
      const errorMessage =
        typeof error.response.data === 'string'
          ? error.response.data
          : 'An error occurred'

      throw new Error(errorMessage)
    } else if (error instanceof Error) {
      throw new Error(error.message)
    } else {
      throw new Error('An unknown error occurred')
    }
  }
}
