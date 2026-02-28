import React from 'react'

import {
  PaginationButton,
  PaginationContainer,
  PaginationInfo,
} from './Pagination.styles'

interface PaginationProps {
  currentPage: number
  totalEntries: number
  onPageChange: (page: number) => void
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalEntries,
  onPageChange,
}) => {
  const entriesPerPage = 3
  const totalPages = Math.ceil(totalEntries / entriesPerPage)

  return (
    <PaginationContainer>
      <PaginationInfo>
        Showing {entriesPerPage * (currentPage - 1) + 1} to{' '}
        {Math.min(entriesPerPage * currentPage, totalEntries)} of{' '}
        {totalEntries.toLocaleString()} projects
      </PaginationInfo>
      <div>
        <PaginationButton
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          &lt;
        </PaginationButton>
        {Array.from({ length: totalPages }, (_, idx) => idx + 1)
          .slice(0, 3)
          .map(page => (
            <PaginationButton
              key={page}
              active={currentPage === page}
              onClick={() => onPageChange(page)}
            >
              {page}
            </PaginationButton>
          ))}
        <PaginationButton disabled>&hellip;</PaginationButton>
        <PaginationButton onClick={() => onPageChange(totalPages)}>
          {totalPages}
        </PaginationButton>
        <PaginationButton
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          &gt;
        </PaginationButton>
      </div>
    </PaginationContainer>
  )
}
