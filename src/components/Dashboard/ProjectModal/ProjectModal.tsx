import React, { useEffect, useState } from 'react'

import crossSvg from '../../../assets/svg/cross.svg'
import { Project } from '../../ProjectsList/queries'
import {
  CrossSvg,
  Form,
  Input,
  ModalContainer,
  ModalHeader,
  ModalOverlay,
  ModalTitle,
  SubmitButton,
  TextArea,
} from './ProjectModal.styles'
import { useCreateProject, useUpdateProject } from './queries'

interface ModalProps {
  onClose: () => void
  initialData: Project | null
  refetchProjects: () => void
}

export const ProjectModal: React.FC<ModalProps> = ({
  onClose,
  initialData,
  refetchProjects,
}) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const { mutate: createProject } = useCreateProject(onClose, refetchProjects)
  const { mutate: updateProject } = useUpdateProject(initialData?.id ?? '', {
    onSuccess: () => {
      refetchProjects()
      onClose()
    },
  })

  useEffect(() => {
    if (initialData) {
      setName(initialData.name)
      setDescription(initialData.description)
    }
  }, [initialData])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      name,
      description,
      main_organization_id: initialData?.main_organization_id ?? '',
    }

    if (initialData) {
      updateProject(payload)
    } else {
      createProject(payload)
    }
  }

  return (
    <ModalOverlay>
      <ModalContainer>
        <ModalHeader>
          <ModalTitle>{initialData ? 'Edit' : 'Create'} Project</ModalTitle>
        </ModalHeader>
        <Form onSubmit={handleSubmit}>
          <Input
            value={name}
            placeholder='Name'
            onChange={e => setName(e.target.value)}
            required
          />
          <TextArea
            value={description}
            placeholder='Description'
            onChange={e => setDescription(e.target.value)}
            required
          />
          <SubmitButton type='submit'>
            {initialData ? 'Save' : 'Create'}
          </SubmitButton>
        </Form>
      </ModalContainer>
      <CrossSvg src={crossSvg} onClick={onClose} />
    </ModalOverlay>
  )
}
