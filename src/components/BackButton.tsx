import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const BackButton = () => {
  const navigation = useNavigation<any>();
  
  return (
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <View style={styles.container}>
        <Icon name="chevron-left" size={18} color={'#FFF'} />
      </View>
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  container: {
    width: 50,
    height: 50,
    backgroundColor: '#ffffff7c',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
