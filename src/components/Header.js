import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Garagem{'\n'}
        dos Sonhos
      </Text>

      <Text style={styles.subtitle}>
        Explore, compare e salve seus favoritos
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F8F9FA',
    paddingTop: 56,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  title: {
    color: '#1F2937',
    fontSize: 34,
    fontWeight: '800',
    lineHeight: 40,
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 16,
    marginTop: 10,
  },
});
