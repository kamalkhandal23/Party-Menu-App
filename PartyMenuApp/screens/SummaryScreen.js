import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import { dishes } from '../data/dishes';

export default function SummaryScreen({ route }) {
  const { selectedDishes } = route.params || { selectedDishes: [] };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={selectedDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.category.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>Ingredients:</Text>
              {item.ingredients.map((ing, idx) => (
                <Text key={idx}>• {ing}</Text>
              ))}
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#fff', padding: 10, borderRadius: 8, marginVertical: 5 },
  image: { width: 80, height: 80, borderRadius: 8 },
  info: { flex: 1, marginLeft: 10 },
  name: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
});