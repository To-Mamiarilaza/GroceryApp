import { ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { FRUITS } from '../constants';
import FruitCard from './FruitCard';

const FruitList = () => {
  const [favoriteItem, setFavoriteItem] = useState<string>('');

  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        {FRUITS.map(fruit => (
          <FruitCard
            key={fruit.id}
            fruit={fruit}
            favoriteItem={favoriteItem}
            setFavoriteItem={setFavoriteItem}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default FruitList;

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
  },
});
