import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  // The [id] part of the URL arrives here, e.g. /category/2 gives id "2".
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns the one matching category, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.card}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.meta}>Category ID: {category.id}</Text>
          <Text style={styles.body}>Products for {category.name} are coming next.</Text>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.body}>
            There is no category with ID "{id}". Go back to Home and pick one from the list.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
    padding: Spacing.three,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.four,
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
