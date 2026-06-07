import { Card, Text } from '@/components';
import { COLORS } from '@/core/constants/colors';
import { FONTS } from '@/core/constants/fonts';
import { TYPOGRAPHY } from '@/core/constants/typography';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import React from 'react';
import { StyleSheet, View } from 'react-native';

type AttributeCardInfoProps = {
  label: string;
  value: string;
  color: string;
  useValueDot?: boolean;
};

export const AttributeCardInfo = ({
  label,
  value,
  color,
  useValueDot = false,
}: AttributeCardInfoProps) => {
  return (
    <Card style={styles.container} disabled>
      <View>
        <Text style={styles.label}>{label}</Text>

        <View style={styles.valueContainer}>
          {useValueDot && <FontAwesome6 name="circle" iconStyle="solid" color={color} size={8} />}

          <Text
            style={[
              styles.value,
              {
                color,
              },
            ]}
          >
            {value}
          </Text>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 10,
    alignItems: 'flex-start',
  },

  label: {
    ...TYPOGRAPHY.sm,
    fontSize: 10,
    marginBottom: 4,
    color: COLORS.gray,
  },

  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  value: {
    ...TYPOGRAPHY.sm,
    fontFamily: FONTS.bold,
  },
});
