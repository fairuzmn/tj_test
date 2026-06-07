import React, { ReactNode } from 'react';
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import { COLORS } from '../core/constants/colors';

type CardProps = TouchableOpacityProps & {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export const Card = ({ children, style, activeOpacity = 0.8, ...props }: CardProps) => {
  return (
    <TouchableOpacity activeOpacity={activeOpacity} style={[styles.card, style]} {...props}>
      {children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    marginBottom: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
