import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';

const Header = () => {
  return (
    <View style={styles.container}>
      <View>
        <TouchableOpacity>
          <Icon name='bars' size={30} color={'#4e4f4e'} />
        </TouchableOpacity>
      </View>
      <View style={styles.cartButton}>
        <TouchableOpacity>
          <Icon name='shopping-cart' size={25} color={'#e8a333'} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  cartButton: {
    width: 45,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fcf2e1',
    borderRadius: 20
  }
});
