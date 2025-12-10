import React, { useState } from 'react';
import { View, TextInput, Alert, StyleSheet, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackScreenProps } from '@react-navigation/stack';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { RootStackParamList, Order } from '../types';

type Props = StackScreenProps<RootStackParamList, 'Checkout'>;

export default function CheckoutScreen({ navigation }: Props) {
  const { cart, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', address: '', phone: '' });

  const handleOrder = async () => {
    if (!form.name || !form.address || !form.phone) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newOrder: Order = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      items: cart,
      total: cartTotal,
      details: form,
    };

    try {
      const existingHistory = await AsyncStorage.getItem('orders');
      const history: Order[] = existingHistory ? JSON.parse(existingHistory) : [];
      history.unshift(newOrder);
      await AsyncStorage.setItem('orders', JSON.stringify(history));
      
      clearCart();
      Alert.alert('Success', 'Order placed successfully!', [
        { text: 'OK', onPress: () => navigation.popToTop() }
      ]);
    } catch (e) {
      Alert.alert('Error', 'Failed to save order');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Shipping Details</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Full Name" 
        placeholderTextColor={colors.textSecondary}
        value={form.name}
        onChangeText={(t) => setForm({...form, name: t})}
      />
      <TextInput 
        style={styles.input} 
        placeholder="Address" 
        placeholderTextColor={colors.textSecondary}
        value={form.address}
        onChangeText={(t) => setForm({...form, address: t})}
      />
      <TextInput 
        style={styles.input} 
        placeholder="Phone Number" 
        keyboardType="phone-pad"
        placeholderTextColor={colors.textSecondary}
        value={form.phone}
        onChangeText={(t) => setForm({...form, phone: t})}
      />
      <View style={styles.summary}>
        <Text style={styles.total}>Total to Pay: ${cartTotal.toFixed(2)}</Text>
      </View>
      <Button title="Place Order" onPress={handleOrder} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  header: { color: colors.textPrimary, fontSize: 24, marginBottom: 30, fontWeight: '300' },
  input: { backgroundColor: colors.cardBg, color: colors.textPrimary, padding: 15, borderRadius: 0, marginBottom: 15, borderWidth: 1, borderColor: colors.border },
  summary: { marginVertical: 30, paddingTop: 20, borderTopWidth: 1, borderTopColor: colors.border },
  total: { color: colors.accent, fontSize: 20, textAlign: 'center', fontWeight: 'bold' },
});