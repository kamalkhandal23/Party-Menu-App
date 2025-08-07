import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const IngredientScreen = ({ route }) => {
  const { dish } = route.params || {};

  // Mock ingredients for demonstration (can be expanded based on dish)
  const ingredients = [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onion', quantity: '100g' },
    { name: 'Capsicum', quantity: '50g' },
    { name: 'Spices', quantity: 'as needed' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{dish?.name || 'Dish Name'}</Text>
      <Text style={styles.description}>
        {dish?.description || 'Description not available'}
      </Text>
      <Text style={styles.sectionTitle}>Ingredients:</Text>
      {ingredients.map((item, index) => (
        <Text key={index} style={styles.ingredient}>
          {item.name}: {item.quantity}
        </Text>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  description: { fontSize: 16, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  ingredient: { fontSize: 16, marginBottom: 5 },
});

export default IngredientScreen;