import { Card, Text } from '@/components';
import { COLORS } from '@/core/constants/colors';
import { FONTS } from '@/core/constants/fonts';
import { TYPOGRAPHY } from '@/core/constants/typography';
import { getRevenueColor } from '@/core/utils/colorUtils';
import { formatDateTime } from '@/core/utils/dateUtils';
import { VehicleDetailRouteProp } from '@/navigation/types';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { LeafletView } from 'react-native-leaflet-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AttributeCardInfo } from '../components/AttributeCardInfo';
import { AttributeLineInfo } from '../components/AttributeLineInfo';

function VehicleDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute<VehicleDetailRouteProp>();

  const { vehicle } = route.params;

  const revenueColor = getRevenueColor(vehicle.attributes.revenue);

  const onBackPress = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Card style={styles.backButton} onPress={onBackPress}>
          <FontAwesome6
            name="chevron-left"
            iconStyle="solid"
            color={COLORS.cyan}
            style={styles.backIcon}
          />

          <Text style={styles.backText}>Back to List</Text>
        </Card>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.topSection}>
          <View style={styles.vehicleInfo}>
            <View style={styles.iconContainer}>
              <FontAwesome6 name="bus" color={COLORS.white} iconStyle="solid" />
            </View>

            <Text style={styles.vehicleLabel}>{vehicle.attributes.label}</Text>
          </View>

          <View>
            <Text style={styles.sectionLabel}>OPERATIONAL MODE</Text>

            <View style={styles.operationalMode}>
              <FontAwesome6 name="circle" iconStyle="solid" color={revenueColor} size={8} />

              <Text
                style={[
                  styles.revenueValue,
                  {
                    color: revenueColor,
                  },
                ]}
              >
                {vehicle.attributes.revenue}
              </Text>
            </View>
          </View>
        </View>

        <Card style={styles.mapCard} disabled>
          <LeafletView
            zoom={16}
            mapCenterPosition={{
              lat: vehicle.attributes.latitude,
              lng: vehicle.attributes.longitude,
            }}
            mapMarkers={[
              {
                position: {
                  lat: vehicle.attributes.latitude,
                  lng: vehicle.attributes.longitude,
                },
                icon: '📍',
                size: [32, 32],
              },
            ]}
          />
        </Card>

        <View style={styles.attributeRow}>
          <AttributeCardInfo
            label="TRANSMIT STATUS"
            value={vehicle.attributes.current_status}
            color={getRevenueColor(vehicle.attributes.revenue)}
            useValueDot
          />

          <AttributeCardInfo
            label="PASSENGER LOAD"
            value={vehicle.attributes.occupancy_status ?? '-'}
            color={COLORS.white}
          />
        </View>

        <View style={styles.attributeRow}>
          <AttributeCardInfo
            label="CURRENT ROUTE"
            value={vehicle.relationships.route.data?.id ?? '-'}
            color={COLORS.cyan}
          />

          <AttributeCardInfo
            label="TRIP ID"
            value={vehicle.relationships.trip.data?.id ?? '-'}
            color={COLORS.cyan}
          />
        </View>

        <Card style={styles.detailsCard} disabled>
          <AttributeLineInfo
            label="Exact Latitude"
            value={vehicle.attributes.latitude.toString()}
            isFirst
          />

          <AttributeLineInfo
            label="Exact Longitude"
            value={vehicle.attributes.longitude.toString()}
          />

          <AttributeLineInfo
            label="Bearing"
            value={vehicle.attributes.bearing != null ? `${vehicle.attributes.bearing}°` : '-'}
          />

          <AttributeLineInfo label="Speed" value={`${vehicle.attributes.speed ?? 0}`} />

          <AttributeLineInfo
            label="Last Transmit"
            value={formatDateTime(vehicle.attributes.updated_at)}
            isLast
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    paddingTop: 10,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  backButton: {
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
  },

  backIcon: {
    paddingHorizontal: 5,
  },

  backText: {
    ...TYPOGRAPHY.xs,
    color: COLORS.white,
    fontFamily: FONTS.bold,
  },

  content: {
    padding: 20,
  },

  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  vehicleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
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

  vehicleLabel: {
    ...TYPOGRAPHY.xxxl,
  },

  sectionLabel: {
    ...TYPOGRAPHY.sm,
    fontSize: 10,
    marginBottom: 4,
    color: COLORS.gray,
  },

  operationalMode: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 5,
  },

  revenueValue: {
    ...TYPOGRAPHY.md,
    fontFamily: FONTS.bold,
  },

  mapCard: {
    height: 250,
    marginVertical: 30,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  attributeRow: {
    flexDirection: 'row',
    gap: 10,
  },

  detailsCard: {
    marginBottom: 40,
    borderRadius: 10,
  },
});

export default VehicleDetailScreen;
