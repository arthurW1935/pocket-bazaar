import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { RootStackParamList } from '../types';

type Props = StackScreenProps<RootStackParamList, 'Cart'>;

export default function CartScreen({ navigation }: Props) {
  const { cart, updateQuantity, cartTotal } = useCart();

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
            <View style={styles.controls}>
              <TouchableOpacity onPress={() => updateQuantity(item.id, -1)}>
                <Text style={styles.action}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qty}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => updateQuantity(item.id, 1)}>
                <Text style={styles.action}>+</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Your cart is empty.</Text>}
      />
      {cart.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${cartTotal.toFixed(2)}</Text>
          </View>
          <Button title="Checkout" onPress={() => navigation.navigate('Checkout')} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20 },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: colors.border },
  itemTitle: { color: colors.textPrimary, flex: 1, marginRight: 10 },
  controls: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.cardBg, borderRadius: 4 },
  action: { color: colors.accent, fontSize: 18, paddingHorizontal: 10, paddingVertical: 5 },
  qty: { color: colors.textPrimary, paddingHorizontal: 5 },
  price: { color: colors.textPrimary, width: 70, textAlign: 'right', fontWeight: 'bold' },
  empty: { color: colors.textSecondary, textAlign: 'center', marginTop: 50 },
  footer: { marginTop: 20 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  totalLabel: { color: colors.textSecondary, fontSize: 18 },
  totalValue: { color: colors.accent, fontSize: 18, fontWeight: 'bold' },
});