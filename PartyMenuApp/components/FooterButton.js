import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MenuContext } from '../context/MenuContext';

const FooterButton = ({ totalSelected }) => {
  const navigation = useNavigation();
  const { selectedItems } = useContext(MenuContext);

  const handleContinue = () => {
    if (totalSelected > 0) {
      navigation.navigate('Summary', { selectedDishes: selectedItems });
    }
  };

  return (
    <View style={styles.footer}>
      <Text style={styles.count}>Total Dish Selected: {totalSelected}</Text>
      <TouchableOpacity
        style={[styles.button, totalSelected === 0 && styles.disabledButton]}
        onPress={handleContinue}
        disabled={totalSelected === 0}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: { padding: 10, backgroundColor: '#f9f9f9', borderTopWidth: 1, borderColor: '#ddd' },
  count: { fontSize: 16, marginBottom: 5 },
  button: { backgroundColor: '#000', padding: 10, borderRadius: 5, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16 },
  disabledButton: { backgroundColor: '#666' }, // Disabled state styling
});

export default FooterButton;