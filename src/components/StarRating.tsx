import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';

type Props = {
  rate: number;
};

const StarRating = ({ rate }: Props) => {
  const starNumber = 5;

  return (
    <View style={styles.container}>
      {[...Array(starNumber)].map((_, i) => (
        <Icon
          key={i}
          name="star"
          style={styles.star}
          size={25}
          color={i + 1 <= rate ? '#FFD700' : '#C0C0C0'}
        />
      ))}
    </View>
  );
};

export default StarRating;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  star: {
    marginRight: 6,
  },
});
