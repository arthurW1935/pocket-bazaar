import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../theme/colors';
import { Order } from '../types';

export default function OrderHistoryScreen() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const history = await AsyncStorage.getItem('orders');
    if (history) setOrders(JSON.parse(history));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.date}>{item.date}</Text>
              <Text style={styles.price}>${item.total.toFixed(2)}</Text>
            </View>
            <Text style={styles.id}>Order ID: {item.id}</Text>
            <Text style={styles.items}>{item.items.length} Items</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No past orders found.</Text>}
        contentContainerStyle={{ padding: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  card: { backgroundColor: colors.cardBg, padding: 15, marginBottom: 15, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: colors.accent },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  date: { color: colors.textPrimary, fontSize: 16, fontWeight: 'bold' },
  price: { color: colors.accent, fontSize: 16, fontWeight: 'bold' },
  id: { color: colors.textSecondary, fontSize: 12, marginBottom: 5 },
  items: { color: colors.textSecondary, fontStyle: 'italic' },
  empty: { color: colors.textSecondary, textAlign: 'center', marginTop: 50 },
});