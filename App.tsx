import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

// Context
import { CartProvider } from './src/context/CartContext';

// Screens
import ProductListScreen from './src/screens/ProductListScreen';
import ProductDetailsScreen from './src/screens/ProductDetailsScreen';
import CartScreen from './src/screens/CartScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';
import OrderHistoryScreen from './src/screens/OrderHistoryScreen';

// Theme & Types
import { colors } from './src/theme/colors';
import { RootStackParamList } from './src/types';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            title: 'Pocket Bazaar',
            headerTitleAlign: 'center',
            headerStyle: {
              backgroundColor: colors.background,
            },
            headerTintColor: colors.textPrimary,
            headerTitleStyle: {
              fontWeight: '300',
            },
            headerShadowVisible: false, 
          }}
        >
          <Stack.Screen name="Shop" component={ProductListScreen} options={{ title: 'POCKET BAZAAR' }} />
          <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} options={{ title: 'DETAILS' }} />
          <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'YOUR CART' }} />
          <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'CHECKOUT' }} />
          <Stack.Screen name="History" component={OrderHistoryScreen} options={{ title: 'PAST ORDERS' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}