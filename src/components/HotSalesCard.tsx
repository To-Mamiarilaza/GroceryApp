import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Fruit } from '../types';
import { formatPrice } from '../utils';
import { useNavigation } from '@react-navigation/native';

type Props = {
  fruit: Fruit;
};

const HotSalesCard = ({ fruit }: Props) => {
  const navigation = useNavigation<any>();

  return (
    <TouchableOpacity onPress={() => navigation.navigate('Detail', { fruit })}>
      <View style={styles.container}>
        <Image source={fruit.image} style={styles.fruitImage} />
        <View style={[styles.background, { backgroundColor: fruit.color }]}>
          <Text style={styles.price}>{formatPrice(fruit.price)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default HotSalesCard;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 12,
  },
  fruitImage: {
    width: 85,
    height: 85,
    marginBottom: -60,
    zIndex: 10,
  },
  background: {
    margin: 12,
    width: 80,
    height: 80,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  price: {
    fontWeight: '500',
    marginBottom: 12,
  },
});
