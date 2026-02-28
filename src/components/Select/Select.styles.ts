import styled, { css } from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const SelectContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
`

export const Label = styled.label<{ themeType: 'dark' | 'light' }>`
  font-size: ${FONT_SIZE.LARGE};
  font-weight: bold;

  ${({ themeType }) =>
    themeType === 'dark'
      ? css`
          color: ${COLORS.WHITE};
        `
      : css`
          color: ${COLORS.GREY};
        `}
`

export const StyledSelect = styled.select<{ themeType: 'dark' | 'light' }>`
  border: 1px solid;
  border-radius: 10px;
  font-size: 16px;
  padding: 15px 20px;
  outline: none;
  cursor: pointer;
  transition: border-color 0.3s ease;

  ${({ themeType }) =>
    themeType === 'dark'
      ? css`
          background-color: ${COLORS.GREY};
          border-color: ${COLORS.LIGHT_GREY};
          color: ${COLORS.WHITE};

          &:focus {
            border-color: ${COLORS.LIGHT_GREY};
          }

          option {
            background-color: ${COLORS.GREY};
            color: ${COLORS.WHITE};
          }
        `
      : css`
          background-color: ${COLORS.WHITE};
          border-color: ${COLORS.WHITE};
          color: ${COLORS.GREY};

          &:focus {
            border-color: ${COLORS.LIGHT_GREY};
          }

          option {
            background-color: ${COLORS.WHITE};
            color: ${COLORS.GREY};
          }
        `}
`
