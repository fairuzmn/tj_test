import { Card, Text } from '@/components';
import { COLORS } from '@/core/constants/colors';
import { FONTS } from '@/core/constants/fonts';
import { TYPOGRAPHY } from '@/core/constants/typography';
import { getStatusColor } from '@/core/utils/colorUtils';
import { formatDateTime } from '@/core/utils/dateUtils';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Vehicle } from '../types/Vehicle';

type VehicleCardProps = {
  vehicle: Vehicle;
  onPress: () => void;
};

export const VehicleCard = ({ vehicle, onPress }: VehicleCardProps) => {
  const routeId = vehicle.relationships.route.data?.id;

  const status = vehicle.attributes.current_status;
  const statusColor = getStatusColor(status);

  const latitude = vehicle.attributes.latitude.toFixed(6);
  const longitude = vehicle.attributes.longitude.toFixed(6);

  const updatedAt = formatDateTime(vehicle.attributes.updated_at);

  return (
    <Card onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.iconContainer}>
            <FontAwesome6 name="bus" color={COLORS.white} iconStyle="solid" />
          </View>

          <View>
            <Text style={styles.vehicleTitle}>#{vehicle.id}</Text>

            <View style={styles.routeContainer}>
              <Text style={styles.routeText}>Route</Text>
              <Text style={styles.routeId}>{routeId}</Text>
            </View>
          </View>
        </View>

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: `${statusColor}20`,
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color: statusColor,
              },
            ]}
          >
            {status}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <View>
          <Text style={styles.infoLabel}>GPS LOCATION</Text>

          <Text style={styles.infoValue}>
            {latitude}, {longitude}
          </Text>
        </View>

        <View style={styles.rightInfo}>
          <Text style={styles.infoLabel}>LAST TRANSMIT</Text>

          <Text style={styles.infoValue}>{updatedAt}</Text>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  headerContent: {
    flexDirection: 'row',
    gap: 10,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },

  vehicleTitle: {
    ...TYPOGRAPHY.md,
    fontFamily: FONTS.bold,
    color: COLORS.white,
  },

  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },

  routeText: {
    ...TYPOGRAPHY.xs,
    color: COLORS.gray,
  },

  routeId: {
    ...TYPOGRAPHY.xs,
    color: COLORS.cyan,
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  statusText: {
    fontSize: 10,
    fontFamily: FONTS.bold,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  rightInfo: {
    alignItems: 'flex-end',
  },

  infoLabel: {
    fontSize: 10,
    color: COLORS.gray,
  },

  infoValue: {
    marginTop: 6,
    color: COLORS.white,
  },
});
