import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useRoute } from '@react-navigation/native';
import { Fruit } from '../types';
import BackButton from '../components/BackButton';
import FruitDescription from '../components/FruitDescription';

const DetailScreen = ({ navigation }: any) => {
  const route = useRoute<any>();
  const { fruit } = route.params as { fruit: Fruit };

  return (
    <View style={[styles.container, { backgroundColor: fruit.color }]}>
        <View style={styles.backButtonContainer} >
            <BackButton />
        </View>
        <View style={styles.imageContainer} >
            <Image source={fruit.image} style={styles.fruitImage} />
        </View>
        <FruitDescription fruit={fruit} />
    </View>
  );
};

export default DetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButtonContainer: {
    margin: 12
  },
  imageContainer: {
    alignItems: 'center'
  },
  fruitImage: {
    width: 270,
    height: 270
  }
});
