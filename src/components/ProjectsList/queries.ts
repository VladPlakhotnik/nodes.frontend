import {
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult,
  useMutation,
  useQuery,
  useQueryClient,
} from 'react-query'

import { sendRequest } from '../../api/api'
import { IDiagram } from '../Diagram/queries'

export interface Project {
  id: string
  name: string
  description: string
  created_at: string
  updated_at: string | null
  main_organization_id: string
  diagrams: IDiagram[]
}

export const useGetProjects = (
  options?: UseQueryOptions<Project[], Error>,
): UseQueryResult<Project[], Error> => {
  return useQuery<Project[], Error>(
    'GetProjects',
    () =>
      sendRequest<Project[]>({ method: 'GET', url: '/main_diagram/projects' }),
    {
      staleTime: 60000,
      cacheTime: 300000,
      ...options,
    },
  )
}

export const useDeleteProject = (
  options?: UseMutationOptions<void, Error, string>,
): UseMutationResult<void, Error, string> => {
  const queryClient = useQueryClient()

  return useMutation<void, Error, string>(
    (projectId: string) =>
      sendRequest<void>({
        method: 'DELETE',
        url: `/main_diagram/projects/${projectId}`,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('GetProjects')
      },
      ...options,
    },
  )
}
