import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Fruit } from '../types';
import { formatPrice } from '../utils';
import StarRating from './StarRating';

type Props = {
  fruit: Fruit;
};

const FruitDescription = ({ fruit }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.headingTitle}>{fruit.name}</Text>
      <View style={styles.detailsContainer}>
        <Text style={styles.shortDescription}>{fruit.shortDescription}</Text>
        <Text style={styles.price}>{formatPrice(fruit.price)}</Text>
      </View>
      <View style={styles.ratingContainer}>
        <StarRating rate={fruit.rate} />
      </View>
      <View style={styles.descriptionContainer}>
        <Text style={styles.longDescription}>{fruit.longDescription}</Text>
      </View>
      <View style={styles.actionContainer}>
        <View style={styles.priceContainer}>
          <Text style={styles.bigPrice}>{formatPrice(fruit.price)}</Text>
        </View>
        <View style={styles.buttonContainer} >
          <TouchableOpacity>
            <View style={[styles.button, {backgroundColor: fruit.color}]} >
              <Text style={styles.buttonText}>Add to cart</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default FruitDescription;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    marginTop: 64,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingTop: 32,
  },
  headingTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  shortDescription: {
    fontSize: 14,
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
  },
  ratingContainer: {
    marginTop: 12,
  },
  descriptionContainer: {
    flex: 1,
    marginTop: 24,
  },
  longDescription: {
    fontSize: 16,
  },
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  priceContainer: {
    flex: 1
  },
  bigPrice: {
    fontSize: 24,
  },
  buttonContainer: {
    flex: 3
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#FFF'
  }
});
