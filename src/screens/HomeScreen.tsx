import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import HeadingTitles from '../components/HeadingTitles';
import ProductFilter from '../components/ProductFilter';
import FruitList from '../components/FruitList';
import HotSales from '../components/HotSales';

const HomeScreen = ({navigation}: any) => {
  return (
    <SafeAreaView style={styles.mainFrame}>
      <Header />
      <HeadingTitles />
      <ProductFilter />
      <FruitList />
      <HotSales navigation={navigation} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainFrame: {
    flex: 1,
    backgroundColor: '#FFF',
  },
});

export default HomeScreen;
