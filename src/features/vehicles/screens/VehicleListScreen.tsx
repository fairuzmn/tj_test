import { Text } from '@/components';
import { COLORS } from '@/core/constants/colors';
import { FilterList, VehicleCard } from '@/features/vehicles/components';
import { useFilters, useVehicles } from '@/features/vehicles/hooks';
import { Vehicle } from '@/features/vehicles/types/Vehicle';
import { RouteNavigationProp } from '@/navigation/types';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export const VehicleListScreen = () => {
  const [isFilterModalVisible, setFilterModalVisible] = useState(false);

  const navigation = useNavigation<RouteNavigationProp>();

  const {
    routes,
    trips,
    isLoading: isFiltersLoading,
    selectedRoutes,
    selectedTrips,
    toggleRoute,
    toggleTrip,
    clearFilters,
  } = useFilters();

  const { vehicles, isLoading, isRefreshing, isFetchingMore, error, onRefresh, loadMore } =
    useVehicles(selectedRoutes, selectedTrips);

  const activeFilterCount = selectedRoutes.length + selectedTrips.length;

  const onPressVehicle = (vehicle: Vehicle) => {
    navigation.navigate('VehicleDetail', {
      vehicle,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {isLoading ? (
        <View style={styles.centeredContainer}>
          <ActivityIndicator size="large" color={COLORS.cyan} />
        </View>
      ) : error && vehicles.length === 0 ? (
        <View style={styles.centeredContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        <FlashList
          data={vehicles}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <VehicleCard vehicle={item} onPress={() => onPressVehicle(item)} />
          )}
          contentContainerStyle={styles.listContent}
          onEndReached={loadMore}
          onEndReachedThreshold={0.2}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={COLORS.white}
            />
          }
          ListFooterComponent={
            isFetchingMore ? (
              <ActivityIndicator style={styles.footerLoader} size="small" color={COLORS.cyan} />
            ) : (
              <View style={styles.footerSpacing} />
            )
          }
        />
      )}

      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.filterButton}
        onPress={() => setFilterModalVisible(true)}
      >
        <FontAwesome6 name="sliders" size={18} color={COLORS.white} iconStyle="solid" />

        {activeFilterCount > 0 && (
          <View style={styles.filterBadge}>
            <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
          </View>
        )}
      </TouchableOpacity>

      <Modal
        visible={isFilterModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={clearFilters}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Filter Routes</Text>

            <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          </View>

          <FilterList
            routes={routes}
            trips={trips}
            selectedRoutes={selectedRoutes}
            selectedTrips={selectedTrips}
            isLoading={isFiltersLoading}
            onToggleRoute={toggleRoute}
            onToggleTrip={toggleTrip}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    marginTop: 16,
  },

  errorText: {
    padding: 20,
    textAlign: 'center',
    color: COLORS.red,
  },

  footerLoader: {
    marginVertical: 20,
  },

  footerSpacing: {
    height: 40,
  },

  filterButton: {
    position: 'absolute',
    right: 24,
    bottom: 10,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },

  filterBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.cyan,
    borderWidth: 2,
    borderColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  filterBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.background,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },

  clearText: {
    fontSize: 16,
    color: COLORS.gray,
  },

  doneText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.cyan,
  },
});
