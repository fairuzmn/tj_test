import { Text } from '@/components';
import { COLORS } from '@/core/constants/colors';
import { FONTS } from '@/core/constants/fonts';
import { TYPOGRAPHY } from '@/core/constants/typography';
import { useChuckerContext } from '@iuzairaslam/react-native-chuck-interceptor';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VehicleListScreen } from './VehicleListScreen';

export default function HomeScreen() {
  const { openChucker } = useChuckerContext();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.portalLabel}>MBTA SYSTEM PORTAL</Text>

          <Text style={styles.title}>Fleet Tracker</Text>
        </View>

        <TouchableOpacity onLongPress={openChucker}>
          <View style={styles.iconContainer}>
            <FontAwesome6 name="bus" color={COLORS.white} iconStyle="solid" />
          </View>
        </TouchableOpacity>
      </View>

      <VehicleListScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  portalLabel: {
    ...TYPOGRAPHY.xs,
    color: COLORS.cyan,
    letterSpacing: 2,
    marginBottom: 4,
  },

  title: {
    ...TYPOGRAPHY.xxl,
    color: COLORS.white,
    fontFamily: FONTS.bold,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
