import { FONTS } from './fonts';

export const TYPOGRAPHY = {
  xs: {
    fontSize: 12,
    fontFamily: FONTS.regular,
  },
  sm: {
    fontSize: 14,
    fontFamily: FONTS.regular,
  },
  md: {
    fontSize: 16,
    fontFamily: FONTS.regular,
  },
  lg: {
    fontSize: 18,
    fontFamily: FONTS.regular,
  },
  xl: {
    fontSize: 20,
    fontFamily: FONTS.bold,
  },
  xxl: {
    fontSize: 24,
    fontFamily: FONTS.bold,
  },
  xxxl: {
    fontSize: 30,
    fontFamily: FONTS.bold,
  },
} as const;
