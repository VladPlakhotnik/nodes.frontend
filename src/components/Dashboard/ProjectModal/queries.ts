import { useMutation, useQueryClient } from 'react-query'

import { sendRequest } from '../../../api/api'

export interface Project {
  id: string
  name: string
  description: string
  created_at: string
  updated_at: string
  main_organization_id: string
}

interface CreateProjectPayload {
  name: string
  description: string
}

const createDiagram = (draftId: string) =>
  sendRequest<void>({
    method: 'POST',
    url: '/main_diagram/diagrams/draft',
    data: {
      name: 'Draft Diagram',
      description: 'Auto-created diagram for project',
      main_project_id: draftId,
      tables: [],
      many_to_many: [],
    },
  })

export const useCreateProject = (
  onClose: () => void,
  refetchProjects: () => void,
  options = {},
) => {
  const queryClient = useQueryClient()

  return useMutation(
    async (data: CreateProjectPayload) => {
      const project = await sendRequest<Project>({
        method: 'POST',
        url: '/main_diagram/projects',
        data,
      })

      if (project.id) {
        await createDiagram(project.id)
      }

      return project
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('projects')
        refetchProjects()
        onClose()
      },
      ...options,
    },
  )
}

export const useUpdateProject = (projectId: string, options = {}) => {
  const queryClient = useQueryClient()

  return useMutation(
    (data: CreateProjectPayload) =>
      sendRequest<Project>({
        method: 'PATCH',
        url: `/main_diagram/projects/${projectId}`,
        data,
      }),
    { onSuccess: () => queryClient.invalidateQueries('projects'), ...options },
  )
}
