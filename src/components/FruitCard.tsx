import {
  Image,
  StyleSheet,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React from 'react';
import { Fruit } from '../types';
import Icon from 'react-native-vector-icons/FontAwesome';
import { formatPrice } from '../utils';
import { useNavigation } from '@react-navigation/native';

type Props = {
  fruit: Fruit;
  favoriteItem: string;
  setFavoriteItem: React.Dispatch<React.SetStateAction<string>>;
};

const FruitCard = ({ fruit, favoriteItem, setFavoriteItem }: Props) => {
  let isFavorite = favoriteItem == fruit.name;
  const navigation = useNavigation<any>();

  const handleFavoriteSelection = () => {
    if (isFavorite) {
      setFavoriteItem('');
    } else {
      setFavoriteItem(fruit.name);
    }
  };

  return (
    <TouchableWithoutFeedback
      onPress={() => navigation.navigate('Detail', { fruit })}
    >
      <View style={[styles.container, { backgroundColor: fruit.color }]}>
        <View style={styles.favoriteContainer}>
          <TouchableOpacity onPress={() => handleFavoriteSelection()}>
            <View style={styles.favoriteButton}>
              <Icon
                name="heart"
                size={18}
                color={isFavorite ? '#FF4C4C' : '#FFF'}
                style={{ marginTop: 2 }}
              />
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.fruitImageContainer}>
          <Image source={fruit.image} style={styles.fruitImage} />
        </View>
        <View style={styles.descriptionContainer}>
          <Text style={styles.fruitName}>{fruit.name}</Text>
          <Text style={styles.fruitPrice}>{formatPrice(fruit.price)}</Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default FruitCard;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 12,
    padding: 12,
    width: 240,
    backgroundColor: 'green',
    alignItems: 'center',
    borderRadius: 24,
  },
  favoriteContainer: {
    alignSelf: 'stretch',
    flexDirection: 'row-reverse',
  },
  favoriteButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff7c',
    borderRadius: 16,
  },
  fruitImageContainer: {
    shadowColor: '#000',
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 50 },
    shadowOpacity: 0.6,
  },
  descriptionContainer: {
    alignSelf: 'stretch',
    paddingHorizontal: 8,
  },
  fruitImage: {
    width: 200,
    height: 200,
  },
  fruitName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  fruitPrice: {
    fontSize: 14,
    fontWeight: '400',
    color: '#FFF',
  },
});
