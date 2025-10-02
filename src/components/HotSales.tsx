import { ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { FRUITS } from '../constants';
import HotSalesCard from './HotSalesCard';

const HotSales = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.headingTitle}>Hot Sales</Text>
      <View style={styles.itemsContainer} >
        <ScrollView horizontal >
            {FRUITS.map(fruit => (
                <HotSalesCard key={fruit.id} fruit={fruit} />
            ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default HotSales;

const styles = StyleSheet.create({
  container: {
    marginTop: 32
  },
  headingTitle: {
    fontSize: 18,
    fontWeight: '400',
    marginLeft: 12
  },
  itemsContainer: {

  }
});
