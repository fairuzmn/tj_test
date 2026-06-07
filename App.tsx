import { ChuckerProvider } from '@iuzairaslam/react-native-chuck-interceptor';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <>
      <ChuckerProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <RootNavigator />
        </GestureHandlerRootView>
      </ChuckerProvider>
    </>
  );
}
