import { mediaSizes } from './variables';

export const device = {
  smallViewport: `@media only screen and (max-width: ${mediaSizes.small})`,
  mediumViewport: `@media only screen and (max-width: ${mediaSizes.medium})`,
  largeViewport: `@media only screen and (max-width: ${mediaSizes.large})`,
  extraLargeViewport: `@media only screen and (max-width: ${mediaSizes.extraLarge})`,
  mobilePotraitViewport: `@media only screen and (max-width: ${mediaSizes.mobilePotrait})`,
};

export const dumb = () => 2;
