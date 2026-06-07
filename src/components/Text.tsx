import { COLORS } from '@/core/constants/colors';
import { FONTS } from '@/core/constants/fonts';
import { Text as RNText, StyleSheet, TextProps } from 'react-native';

type Props = TextProps;

export const Text = ({ style, ...props }: Props) => {
  return <RNText {...props} style={[styles.text, style]} />;
};

const styles = StyleSheet.create({
  text: {
    color: COLORS.white,
    fontFamily: FONTS.bold,
  },
});
