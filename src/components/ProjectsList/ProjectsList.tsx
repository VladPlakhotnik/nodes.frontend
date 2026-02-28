import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { formatDate } from '../../helpers/formatDate'
import { ProjectModal } from '../Dashboard'
import { Pagination } from '../Pagination'
import {
  ActionButton,
  Container,
  CreateButton,
  Loader,
  LoaderContainer,
  MissingData,
  SearchInput,
  SortBySelect,
  TableCell,
  TableContainer,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from './ProjectsList.styles'
import { Project, useDeleteProject, useGetProjects } from './queries'

export const ProjectsList: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const entriesPerPage = 3
  const navigate = useNavigate()
  const { data: projectsData, isLoading, refetch } = useGetProjects()
  const { mutate: deleteProject } = useDeleteProject()

  const handleOpenModal = (e: React.MouseEvent, project: Project | null) => {
    e.stopPropagation()
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setSelectedProject(null)
    setIsModalOpen(false)
  }

  const handleDeleteProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    deleteProject(id)
  }

  const filteredProjects = projectsData?.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const paginatedProjects = filteredProjects?.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage,
  )

  return (
    <Container>
      <CreateButton onClick={e => handleOpenModal(e, null)}>
        Create Project
      </CreateButton>
      <TableContainer>
        <TableHeader>
          <h2>All Projects</h2>
          <div>
            <SearchInput
              type='text'
              placeholder='Search'
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <SortBySelect>
              <option value='newest'>Sort by: Newest</option>
              <option value='oldest'>Sort by: Oldest</option>
            </SortBySelect>
          </div>
        </TableHeader>
        <div>
          <TableRow isHeader>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Description</TableHeaderCell>
            <TableHeaderCell>Created</TableHeaderCell>
            <TableHeaderCell>Updated</TableHeaderCell>
            <TableHeaderCell>Actions</TableHeaderCell>
          </TableRow>
          {isLoading ? (
            <LoaderContainer>
              <Loader />
            </LoaderContainer>
          ) : projectsData ? (
            paginatedProjects?.map((p, i) => (
              <TableRow
                key={i}
                onClick={() => navigate(`/diagram/${p.diagrams[0].id}`)}
              >
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.description}</TableCell>
                <TableCell>{formatDate(p.created_at)}</TableCell>
                <TableCell>
                  {p.updated_at ? formatDate(p.updated_at) : 'No date'}
                </TableCell>
                <TableCell>
                  <ActionButton onClick={e => handleOpenModal(e, p)}>
                    Edit
                  </ActionButton>
                  <ActionButton
                    danger
                    onClick={e => handleDeleteProject(p.id, e)}
                  >
                    Delete
                  </ActionButton>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <MissingData>You dont have any projects</MissingData>
          )}
        </div>
        <Pagination
          currentPage={currentPage}
          totalEntries={projectsData?.length ?? 0}
          onPageChange={setCurrentPage}
        />
      </TableContainer>
      {isModalOpen && (
        <ProjectModal
          onClose={handleCloseModal}
          initialData={selectedProject}
          refetchProjects={refetch}
        />
      )}
    </Container>
  )
}
