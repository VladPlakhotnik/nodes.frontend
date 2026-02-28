import type { Node } from '@xyflow/react'
import {
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult,
  useMutation,
  useQuery,
} from 'react-query'

import { sendRequest } from '../../api/api'

export interface IDiagram {
  created_at: string
  description: string
  id: string
  main_project_id: string
  many_to_many: string[]
  module_name: string
  name: string
  tables: Node[]
  updated_at: string | null
}

export const useGetDiagram = (
  diagramId: string,
  options?: UseQueryOptions<IDiagram, Error>,
): UseQueryResult<IDiagram, Error> => {
  return useQuery<IDiagram, Error>(
    ['GetDiagram', diagramId],
    () =>
      sendRequest<IDiagram>({
        method: 'GET',
        url: `/main_diagram/diagrams/${diagramId}`,
      }),
    {
      staleTime: 60000,
      cacheTime: 300000,
      ...options,
    },
  )
}

export const useUpdateDiagram = (
  options?: UseMutationOptions<IDiagram, Error, IDiagram>,
): UseMutationResult<IDiagram, Error, IDiagram> => {
  return useMutation<IDiagram, Error, IDiagram>(
    (updatedDiagram: IDiagram) =>
      sendRequest<IDiagram>({
        method: 'PATCH',
        url: `/main_diagram/diagrams/${updatedDiagram.id}`,
        data: updatedDiagram,
      }),
    options,
  )
}
