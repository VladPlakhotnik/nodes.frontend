import { useNavigate } from 'react-router-dom'

import arrowSvg from '../../assets/svg/arrow.svg'
import { Container, Img, Logo, ProjectName } from './MenuBar.styles'

interface MenuBarProps {
  projectName?: string
}

export const MenuBar: React.FC<MenuBarProps> = ({ projectName }) => {
  const navigate = useNavigate()

  const handleRouter = () => {
    navigate(`/dashboard`)
  }

  return (
    <Container>
      <Img src={arrowSvg} onClick={handleRouter} />
      <Logo>TNC</Logo>
      <ProjectName>{projectName}</ProjectName>
    </Container>
  )
}
