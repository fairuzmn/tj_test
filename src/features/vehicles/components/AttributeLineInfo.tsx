import { Text } from '@/components';
import { COLORS } from '@/core/constants/colors';
import React from 'react';
import { StyleSheet, View } from 'react-native';

type AttributeLineInfoProps = {
  label: string;
  value: string;
  isFirst?: boolean;
  isLast?: boolean;
};

export const AttributeLineInfo = ({
  label,
  value,
  isFirst = false,
  isLast = false,
}: AttributeLineInfoProps) => {
  return (
    <View style={[styles.container, isFirst && styles.firstItem, isLast && styles.lastItem]}>
      <Text style={styles.label}>{label}</Text>

      <Text>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  firstItem: {
    paddingTop: 0,
  },

  lastItem: {
    borderBottomWidth: 0,
  },

  label: {
    color: COLORS.gray,
  },
});
