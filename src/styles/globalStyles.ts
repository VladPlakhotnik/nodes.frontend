import { createGlobalStyle } from 'styled-components'

import LexendBlack from '../assets/fonts/Lexend-Black.ttf'
import LexendBold from '../assets/fonts/Lexend-Bold.ttf'
import LexendExtraBold from '../assets/fonts/Lexend-ExtraBold.ttf'
import LexendExtraLight from '../assets/fonts/Lexend-ExtraLight.ttf'
import LexendLight from '../assets/fonts/Lexend-Light.ttf'
import LexendMedium from '../assets/fonts/Lexend-Medium.ttf'
import LexendRegular from '../assets/fonts/Lexend-Regular.ttf'
import LexendSemiBold from '../assets/fonts/Lexend-SemiBold.ttf'
import LexendThin from '../assets/fonts/Lexend-Thin.ttf'
import { COLORS, FONT_SIZE } from './theme'

const fonts = [
  { family: 'Lexend', src: LexendBlack, weight: 900, style: 'normal' },
  { family: 'Lexend', src: LexendBold, weight: 700, style: 'normal' },
  { family: 'Lexend', src: LexendExtraBold, weight: 800, style: 'normal' },
  { family: 'Lexend', src: LexendLight, weight: 300, style: 'normal' },
  { family: 'Lexend', src: LexendSemiBold, weight: 600, style: 'normal' },
  { family: 'Lexend', src: LexendMedium, weight: 500, style: 'normal' },
  { family: 'Lexend', src: LexendRegular, weight: 400, style: 'normal' },
  { family: 'Lexend', src: LexendThin, weight: 100, style: 'normal' },
  { family: 'Lexend', src: LexendExtraLight, weight: 200, style: 'normal' },
]

const fontFaces = fonts
  .map(
    font => `
  @font-face {
    font-family: '${font.family}';
    src: url(${font.src}) format('truetype');
    font-weight: ${font.weight};
    font-style: ${font.style};
  }
`,
  )
  .join('\n')

const GlobalStyle = createGlobalStyle`
  ${fontFaces}
  * {
    font-family: 'Lexend', sans-serif !important;
  }
  body {
    margin: 0;
    padding: 0;
    font-family: 'Lexend', sans-serif;
    background-color: ${COLORS.GREY};
    color: ${COLORS.WHITE};
    font-size: ${FONT_SIZE.MEDIUM};
    font-weight: 500;
    letter-spacing: -.02em;
    line-height: ${FONT_SIZE.XXLARGE};
  }

  a {
    text-decoration: none;
    color: inherit;
    list-style: none;
    list-style-type: none;
    outline: 0;
  }

  h1, h2, h3, span {
    padding: 0;
    margin: 0;
  }

  p {
    padding: 0;
    margin: 0;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  ::selection {
  background-color: ${COLORS.LAVENDER}; 
  color: ${COLORS.WHITE}; 
}
`

export default GlobalStyle
