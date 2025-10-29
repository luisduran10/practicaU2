import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function MyFooter() {
  return (
    <View style={{ marginVertical: 40, alignItems: 'center' }}>
  <Text style={{ color: 'gray' }}>© 2025 Empresa Mexicana</Text>
</View>

  );
}

const styles = StyleSheet.create({
  footer: {
    padding: 10,
    alignItems: 'center',
  },
  text: {
    color: '#888',
  },
});
