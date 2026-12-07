import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import ProductCard from '@/components/ProductCard';
import { Colors, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

export default function CategoryScreen() {
  // The [id] part of the URL arrives here, e.g. /category/2 gives id "2".
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns the one matching category, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);

  // filter returns every product that belongs to this category.
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // No cart in this project: ADD only confirms which product was pressed.
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} will be added once the cart is ready.`);
  };

  if (!category) {
    return (
      <View style={styles.screen}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.messageCard}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.body}>
            There is no category with ID "{id}". Go back to Home and pick one from the list.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: category.name }} />

      <Text style={styles.title}>{category.name}</Text>
      <Text style={styles.meta}>{categoryProducts.length} items</Text>

      {categoryProducts.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={handleAdd} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  content: {
    padding: Spacing.three,
    paddingBottom: Spacing.five,
  },
  messageCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.four,
    margin: Spacing.three,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  meta: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: Spacing.one,
    marginBottom: Spacing.three,
  },
  body: {
    fontSize: 15,
    lineHeight: 21,
    color: Colors.textMuted,
    marginTop: Spacing.two,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.danger,
  },
});
