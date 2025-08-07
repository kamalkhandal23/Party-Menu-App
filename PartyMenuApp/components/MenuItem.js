import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MenuContext } from '../context/MenuContext';

const MenuItem = ({ item }) => {
  const { selectedItems, toggleItem } = useContext(MenuContext);
  const isSelected = selectedItems.includes(item);

  return (
    <TouchableOpacity onPress={() => toggleItem(item)}>
      <View style={[styles.item, isSelected && styles.selected]}>
        <Text style={styles.text}>{item}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    padding: 15,
    marginVertical: 6,
    marginHorizontal: 12,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  selected: {
    backgroundColor: '#a5d6a7',
  },
  text: {
    fontSize: 18,
  },
});

export default MenuItem;
