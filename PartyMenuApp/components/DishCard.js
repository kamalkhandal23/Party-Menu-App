import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DishCard = ({ dish, isSelected, toggleItem }) => {
  const navigation = useNavigation();

  const handleIngredientPress = () => {
    navigation.navigate('Ingredient', { dish });
  };

  return (
    <View style={styles.card}>
      <Image source={{ uri: dish.category.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.description}>{dish.description}</Text>
      </View>
      <TouchableOpacity onPress={handleIngredientPress} style={styles.ingredientBtn}>
        <Text>Ingredient</Text>
      </TouchableOpacity>
      {isSelected ? (
        <TouchableOpacity onPress={() => toggleItem(dish)} style={styles.removeBtn}>
          <Text>Remove</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={() => toggleItem(dish)} style={styles.addBtn}>
          <Text>Add +</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', padding: 10, margin: 5, backgroundColor: '#fff', borderRadius: 5, alignItems: 'center' },
  image: { width: 80, height: 80, borderRadius: 5 },
  info: { flex: 1, marginLeft: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  description: { fontSize: 14, color: '#666' },
  ingredientBtn: { padding: 5, borderWidth: 1, borderColor: '#007AFF', borderRadius: 5 },
  addBtn: { backgroundColor: '#FFD700', padding: 5, borderRadius: 5, alignItems: 'center' },
  removeBtn: { backgroundColor: '#FF6347', padding: 5, borderRadius: 5, alignItems: 'center' },
});

export default DishCard;