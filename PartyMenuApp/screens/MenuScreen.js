import React, { useState, useContext } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { MenuContext } from '../context/MenuContext';
import DishCard from '../components/DishCard';
import SearchBar from '../components/SearchBar';
import CategoryTabs from '../components/CategoryTabs';
import FooterButton from '../components/FooterButton';
import { dishes } from '../data/dishes';

const MenuScreen = () => {
  const { selectedItems, toggleItem } = useContext(MenuContext);
  const [category, setCategory] = useState('MAIN COURSE');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDishes = dishes
    .filter(dish => dish.mealType.toUpperCase() === category.toUpperCase())
    .filter(dish => dish.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <View style={styles.container}>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      <CategoryTabs category={category} setCategory={setCategory} dishes={dishes} />
      <FlatList
        data={filteredDishes}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            isSelected={selectedItems.some(d => d.id === item.id)}
            toggleItem={toggleItem}
          />
        )}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No dishes available for this category</Text>}
      />
      <FooterButton totalSelected={selectedItems.length} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  list: { paddingBottom: 60 },
  emptyText: { color: '#fff', textAlign: 'center', padding: 20 },
});

export default MenuScreen;