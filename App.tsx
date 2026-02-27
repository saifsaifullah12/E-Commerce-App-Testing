import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AppState, AppStateStatus, Linking, Text, View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import './global.css';

const linking = {
  prefixes: ['myapp://'],
  config: {
    screens: {
      Login: 'login',
      ProductList: 'products',
      ProductDetails: 'product/:productId',
      Cart: 'cart',
      OrderConfirmation: 'order-confirmed',
      TermsWebView: 'terms',
    },
  },
};

const App = () => {
  const [appStateStatus, setAppStateStatus] = useState<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    // Listener for User Activity (Background/Foreground)
    const subscription = AppState.addEventListener('change', nextAppState => {
      setAppStateStatus(nextAppState);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {/* Hidden element for detox to verify app state if needed */}
      <Text testID="app-state-indicator" style={{ position: 'absolute', opacity: 0 }}>{appStateStatus}</Text>

      <NavigationContainer linking={linking}>
        <AppNavigator />
      </NavigationContainer>
    </View>
  );
};

export default App;
