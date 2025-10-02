import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const HeadingTitles = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.typeName}>Seasonal</Text>
      <Text style={styles.categoryName}>Fruits and Vegetables</Text>
    </View>
  );
};

export default HeadingTitles;

const styles = StyleSheet.create({
  container: {
    padding: 12
  },
  typeName: {
    fontSize: 24,
    fontWeight: '400'
  },
  categoryName: {
    fontSize: 32,
    fontWeight: '400'
  }
});
