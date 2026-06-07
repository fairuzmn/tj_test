import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '@/features/vehicles/screens/HomeScreen';
import VehicleDetailScreen from '@/features/vehicles/screens/VehicleDetailScreen';

import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const screenOptions = {
  headerShown: false,
};

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={screenOptions}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="VehicleDetail" component={VehicleDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
