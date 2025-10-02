import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CATEGORIES } from '../constants';
import React, { useState } from 'react';

const ProductFilter = () => {
  const [selected, setSelected] = useState('Oranges');

  return (
    <View style={styles.container}>
      <ScrollView horizontal={true}>
        {CATEGORIES.map(category => {
          let isSelected = selected == category.name;

          return (
            <TouchableOpacity
              key={category.id}
              onPress={() => setSelected(category.name)}
            >
              <View
                style={[
                  styles.categoryContainer,
                  isSelected && styles.selectedCategoryContainer,
                ]}
              >
                <Text
                  style={[
                    styles.categoryName,
                    isSelected && styles.selectedCategoryName,
                  ]}
                >
                  {category.name}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default ProductFilter;

const styles = StyleSheet.create({
  container: {
    paddingLeft: 12,
    marginTop: 16,
  },
  categoryContainer: {
    marginRight: 24,
    paddingBottom: 4,
  },
  selectedCategoryContainer: {
    borderBottomWidth: 2,
    borderBottomColor: '#e8a333',
  },
  categoryName: {
    fontSize: 18,
  },
  selectedCategoryName: {
    fontWeight: '700',
  },
});
