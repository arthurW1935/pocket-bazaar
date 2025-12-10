import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Product } from '../types';
import { colors } from '../theme/colors';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = width / 2;

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export default function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        {/* resizeMode="contain" ensures the whole product is seen, but looks clean on the gray bg */}
        <Image 
          source={{ uri: product.image }} 
          style={styles.image} 
          resizeMode="contain" 
        />
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={styles.brand} numberOfLines={1}>POCKET BAZAAR</Text>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: COLUMN_WIDTH,
    padding: 10, // Gutters between items
    marginBottom: 20,
  },
  imageContainer: {
    width: '100%',
    height: COLUMN_WIDTH * 1.2,
    backgroundColor: colors.cardBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  image: {
    width: '80%',
    height: '80%',
  },
  infoContainer: {
    paddingHorizontal: 4,
  },
  brand: {
    fontSize: 10,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
    fontWeight: '500',
  },
  title: {
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '400',
    lineHeight: 18,
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  price: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});