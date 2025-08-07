import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const CategoryTabs = ({ category, setCategory, dishes }) => {
  const tabs = ['STARTER', 'MAIN COURSE', 'DESERT', 'SIDES'];

  const getItemCount = (mealType) => {
    return dishes.filter(dish => dish.mealType.toUpperCase() === mealType.toUpperCase()).length;
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const count = getItemCount(tab);
        return (
          <TouchableOpacity
            key={tab}
            onPress={() => setCategory(tab)}
            style={[styles.tab, category === tab && styles.activeTab]}
          >
            <Text style={styles.tabText}>{tab} {count > 0 ? `(${count})` : ''}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#fff' },
  tab: { padding: 10, borderBottomWidth: 2, borderBottomColor: '#fff' },
  activeTab: { borderBottomColor: '#FFD700' },
  tabText: { fontSize: 16 },
});

export default CategoryTabs;