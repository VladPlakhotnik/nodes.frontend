import rotateSvg from '../../assets/svg/rotate.svg'
import { Container, Img } from './DiagramSwitch.styles'

interface MenuBarProps {
  onClick: () => void
}

export const DiagramSwitch: React.FC<MenuBarProps> = ({ onClick }) => {
  return (
    <Container onClick={onClick}>
      <Img src={rotateSvg} />
    </Container>
  )
}
