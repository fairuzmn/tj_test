import { Text } from '@/components';
import { COLORS } from '@/core/constants/colors';
import { Route } from '@/features/vehicles/types/Route';
import { Trip } from '@/features/vehicles/types/Trip';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

interface FilterListProps {
  routes: Route[];
  trips: Trip[];
  selectedRoutes: string[];
  selectedTrips: string[];
  isLoading: boolean;
  onToggleRoute: (id: string) => void;
  onToggleTrip: (id: string) => void;
}

export const FilterList = ({
  routes,
  trips,
  selectedRoutes,
  selectedTrips,
  isLoading,
  onToggleRoute,
  onToggleTrip,
}: FilterListProps) => {
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.cyan} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.sectionTitle}>Routes</Text>

      {routes.map((route) => {
        const isSelected = selectedRoutes.includes(route.id);
        const label = route.attributes.long_name ?? route.attributes.short_name ?? route.id;

        console.log(label, 'label');

        return (
          <TouchableOpacity
            key={route.id}
            style={[styles.filterItem, isSelected && styles.selectedFilterItem]}
            onPress={() => onToggleRoute(route.id)}
          >
            <Text style={[styles.filterLabel, isSelected && styles.selectedFilterLabel]}>
              {label}
            </Text>

            {isSelected && (
              <FontAwesome6 name="check" size={16} color={COLORS.cyan} iconStyle="solid" />
            )}
          </TouchableOpacity>
        );
      })}

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Trips</Text>

      {trips.map((trip) => {
        const isSelected = selectedTrips.includes(trip.id);
        const label = trip.attributes.headsign ?? trip.attributes.name ?? trip.id;

        return (
          <TouchableOpacity
            key={trip.id}
            style={[styles.filterItem, isSelected && styles.selectedFilterItem]}
            onPress={() => onToggleTrip(trip.id)}
          >
            <Text style={[styles.filterLabel, isSelected && styles.selectedFilterLabel]}>
              {label}
            </Text>

            {isSelected && (
              <FontAwesome6 name="check" size={16} color={COLORS.cyan} iconStyle="solid" />
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: 8,
    marginBottom: 12,
  },

  divider: {
    height: 1,
    marginVertical: 15,
  },

  filterItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  selectedFilterItem: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    borderBottomWidth: 0,
  },

  filterLabel: {
    fontSize: 16,
    color: COLORS.gray,
  },

  selectedFilterLabel: {
    color: COLORS.cyan,
    fontWeight: 'bold',
  },
});
