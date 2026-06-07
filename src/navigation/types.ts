import { Vehicle } from '@/features/vehicles/types/Vehicle';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;

  VehicleDetail: {
    vehicle: Vehicle;
  };
};

export type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export type VehicleDetailRouteProp = RouteProp<RootStackParamList, 'VehicleDetail'>;

export type RouteNavigationProp = NativeStackNavigationProp<RootStackParamList>;
