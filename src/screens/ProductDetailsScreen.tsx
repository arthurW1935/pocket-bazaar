import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { RootStackParamList } from '../types';

type Props = StackScreenProps<RootStackParamList, 'ProductDetails'>;

export default function ProductDetailsScreen({ route, navigation }: Props) {
  const { product } = route.params;
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    navigation.navigate('Cart');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.details}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <Button title="Add to Cart" onPress={handleAdd} style={styles.btn} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  imageContainer: { height: 300, backgroundColor: '#fff', padding: 20 },
  image: { width: '100%', height: '100%' },
  details: { padding: 20 },
  title: { fontSize: 22, color: colors.textPrimary, marginBottom: 10, fontWeight: '300' },
  price: { fontSize: 20, color: colors.accent, marginBottom: 20, fontWeight: 'bold' },
  description: { fontSize: 16, color: colors.textSecondary, lineHeight: 24, marginBottom: 30 },
  btn: { marginTop: 10 },
});