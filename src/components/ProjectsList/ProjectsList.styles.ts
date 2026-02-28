import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 20px;
`

export const TableContainer = styled.div`
  background-color: ${COLORS.WHITE};
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  width: 100%;
`

export const TableHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 20px 30px;
`

export const SearchInput = styled.input`
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${COLORS.LIGHT_GREY};
  width: 200px;
`

export const SortBySelect = styled.select`
  margin-left: 40px;
  padding: 10px 15px;
  border-radius: 10px;
  border: 1px solid ${COLORS.LIGHT_GREY};
`

export const TableRow = styled.div<{ isHeader?: boolean }>`
  display: flex;
  border-radius: 20px;
  padding: 10px;
  cursor: ${({ isHeader }) => (isHeader ? 'default' : 'pointer')};
  background-color: ${({ isHeader }) => (isHeader ? 'transparent' : 'white')};
  &:hover {
    background-color: ${({ isHeader }) =>
      isHeader ? 'transparent' : 'rgba(0, 0, 0, 0.05)'};
  }
`

export const TableHeaderCell = styled.div`
  flex: 1;
  padding: 15px;
  font-size: ${FONT_SIZE.MEDIUM};
  color: ${COLORS.GREY};
  font-weight: bold;
`

export const TableCell = styled.div`
  flex: 1;
  padding: 15px;
  font-size: ${FONT_SIZE.MEDIUM};
  color: ${COLORS.BLACK};
`

export const EditButton = styled.div`
  width: 40px;
  height: 40px;
`

export const CreateButton = styled.div`
  cursor: pointer;
  background-color: ${COLORS.GREY};
  color: ${COLORS.WHITE};
  padding: 10px 40px;
  text-align: center;
  border-radius: 20px;
`

export const MissingData = styled.div`
  padding: 100px 0;
  width: 100%;
  text-align: center;
`

export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 100px 0;
`

export const Loader = styled.div`
  width: 60px;
  aspect-ratio: 4;
  background: radial-gradient(
      closest-side at calc(100% / 6) 50%,
      ${COLORS.GREY} 90%,
      #0000
    )
    0 / 75% 100%;
  position: relative;
  animation: l15-0 1s infinite linear;

  &::before {
    content: '';
    position: absolute;
    background: inherit;
    clip-path: inset(0 0 0 50%);
    inset: 0;
    animation: l15-1 0.5s infinite linear;
  }

  @keyframes l15-0 {
    0%,
    49.99% {
      transform: scale(1);
    }
    50%,
    100% {
      transform: scale(-1);
    }
  }

  @keyframes l15-1 {
    0% {
      transform: translateX(-37.5%) rotate(0turn);
    }
    80%,
    100% {
      transform: translateX(-37.5%) rotate(1turn);
    }
  }
`

export const ActionButton = styled.button<{ danger?: boolean }>`
  padding: 10px 15px;
  margin-right: 5px;
  background-color: ${({ danger }) => (danger ? COLORS.RED : COLORS.GREY)};
  color: #fff;
  border: none;
  cursor: pointer;
  border-radius: 10px;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`
