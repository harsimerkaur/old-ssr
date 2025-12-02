import { hexToRgb } from './helpers';

export const brandingGreenColor = '#009b86';
export const darkBrandingGreenColor = '#81cec3';
export const whiteColor = '#fff';
export const greyBackground = '#eceff1';
export const airBnbColor = '#484848';
export const text1 = '#263238';
export const subtext1 = '#78909c';
export const quizYellow = '#fdbd39';
export const feedCardBorderRadius = '1.1px';
export const leftAreaWidth = '20%';
export const primaryBlack = '#272727';

export const light = {
  base: brandingGreenColor,
  text: {
    primary: text1,
    secondary: subtext1,
    black: primaryBlack,
  },
  background: {
    paper: whiteColor,
    default: '#fafafa',
  },
  divider: greyBackground,
  red: '#f87060',
  feedCardBoxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.12)',
};

export const dark = {
  base: darkBrandingGreenColor,
  text: {
    primary: greyBackground,
    secondary: '#b0bec5',
  },
  background: {
    paper: hexToRgb('#121212', 0.93),
    default: '#303030',
  },
  divider: 'rgba(255, 255, 255, 0.12)',
  red: '#f87060',
  feedCardBoxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.12)',
};

export function getInvertedTheme(theme) {
  if (Object.keys(theme).length === 0) {
    return dark;
  }
  // return light;
  return theme.name === 'light' ? dark : light;
}

export function getColor(theme) {
  if (Object.keys(theme).length === 0) {
    return light;
  }
  // return dark;
  return theme.name === 'light' ? light : dark;
}

export const mediaSizes = {
  small: '576px',
  medium: '767px',
  large: '992px',
  extraLarge: '1200px',
  mobilePotrait: '480px',
};

export const feedCardPadding = {
  desktop: '24px',
  tablet: '24px',
  mobile: '16px',
};
