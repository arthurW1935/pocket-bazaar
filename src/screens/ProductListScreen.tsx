import React, { useEffect, useState, useLayoutEffect } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet, Text, TouchableOpacity, StatusBar } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { fetchProducts } from '../api/store';
import ProductCard from '../components/ProductCard';
import { colors } from '../theme/colors';
import { Product, RootStackParamList } from '../types';

type Props = StackScreenProps<RootStackParamList, 'Shop'>;

export default function ProductListScreen({ navigation }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    // Simulate premium loading feeling
    const data = await fetchProducts();
    setProducts(data);
    setLoading(false);
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'SHOP ALL', // Simple, Uppercase
      headerStyle: {
        backgroundColor: colors.background,
        elevation: 0, // Android: Remove shadow
        shadowOpacity: 0, // iOS: Remove shadow
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      },
      headerTintColor: colors.textPrimary,
      headerTitleStyle: {
        fontWeight: '400',
        fontSize: 14,
        letterSpacing: 2, // WIDE spacing for that luxury feel
      },
      headerRight: () => (
        <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={{ marginRight: 20 }}>
          <Text style={styles.headerLink}>CART</Text>
        </TouchableOpacity>
      ),
      headerLeft: () => (
         <TouchableOpacity onPress={() => navigation.navigate('History')} style={{ marginLeft: 20 }}>
          <Text style={styles.headerLink}>ORDERS</Text>
        </TouchableOpacity>
      )
    });
  }, [navigation]);

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="small" color={colors.textPrimary} />
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Dark status bar for light theme */}
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={() => navigation.navigate('ProductDetails', { product: item })} 
          />
        )}
        numColumns={2}
        // Remove padding here because the card handles its own gutters
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.background 
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: colors.background 
  },
  list: { 
    paddingTop: 20,
    paddingHorizontal: 5, 
  },
  headerLink: {
    color: colors.textPrimary,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase'
  }
});