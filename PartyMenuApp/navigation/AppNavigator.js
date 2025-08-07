import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MenuScreen from '../screens/MenuScreen';
import SummaryScreen from '../screens/SummaryScreen';
import IngredientScreen from '../screens/IngredientScreen';
import { dishes } from '../data/dishes';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Menu" component={MenuScreen} />
      <Stack.Screen name="Summary" component={SummaryScreen} />
      <Stack.Screen name="Ingredient" component={IngredientScreen} />
    </Stack.Navigator>
  );
}