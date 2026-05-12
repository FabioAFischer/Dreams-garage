import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EmptyWishlist() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sua garagem ainda esta vazia</Text>
      <Text style={styles.message}>
        Toque em Adicionar nos carros acima para montar sua garagem dos sonhos.
      </Text>
      <Text style={styles.cta}>Escolha seus favoritos e salve aqui.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 24,
    elevation: 3,
    shadowColor: '#111827',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  title: {
    color: '#1F2937',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  message: {
    color: '#6B7280',
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
  },
  cta: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 14,
  },
});
