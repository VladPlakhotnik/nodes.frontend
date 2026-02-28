import styled from 'styled-components'

import { COLORS, FONT_SIZE } from '../../styles/theme'

export const AuthPageContainer = styled.div`
  display: flex;
  height: 100vh;
`

export const LeftPanel = styled.div`
  flex: 1;
  background: linear-gradient(
    135deg,
    ${COLORS.LAVENDER} 0%,
    ${COLORS.GREY} 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 10px;
  color: ${COLORS.WHITE};

  h1 {
    font-size: ${FONT_SIZE.XXXLARGE};
    margin-bottom: 20px;
  }
`

export const RightPanel = styled.form`
  flex: 1;
  padding: 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 30px;
  background-color: ${COLORS.WHITE};
`

export const Title = styled.h1`
  font-size: ${FONT_SIZE.XXXLARGE};
  margin-bottom: 70px;
  color: ${COLORS.GREY};
`

export const Input = styled.input`
  width: 97%;
  padding: 12px;
  margin-bottom: 20px;
  border: 1px solid ${COLORS.LIGHT_GREY};
  border-radius: 10px;
  font-size: ${FONT_SIZE.MEDIUM};
`

export const InputRow = styled.div`
  display: flex;
  width: 100%;
  gap: 20px;

  & > input {
    flex: 1;
  }
`

export const Box = styled.div`
  width: 100%;
`

export const Button = styled.button`
  width: 50%;
  padding: 12px;
  background-color: ${COLORS.BLACK};
  color: ${COLORS.WHITE};
  border: none;
  border-radius: 10px;
  font-size: ${FONT_SIZE.MEDIUM};
  cursor: pointer;
  transition: background-color 0.3s, box-shadow 0.3s;

  &:disabled {
    background-color: ${COLORS.GREY};
  }

  &:hover:enabled {
    background-color: ${COLORS.LAVENDER};
    box-shadow: 0 0 12px ${COLORS.LAVENDER};
  }
`

export const ToggleText = styled.div`
  width: 50%;
  display: flex;
  justify-content: space-between;
  font-size: ${FONT_SIZE.SMALL};
  color: ${COLORS.LIGHT_GREY};
  margin-top: 10px;

  span {
    color: ${COLORS.LAVENDER};
    cursor: pointer;
    text-decoration: underline;

    &:hover {
      color: ${COLORS.GREY};
    }
  }
`

export const ErrorMessage = styled.p`
  color: ${COLORS.RED};
  margin-top: 15px;
`
