import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function WishCarItem({ car, onRemove }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.brand}>{car.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {car.name}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.year}>{car.year}</Text>
          <Text style={styles.price}>{car.price}</Text>
        </View>
      </View>

      <Pressable style={styles.removeButton} onPress={onRemove}>
        <Text style={styles.removeButtonText}>Remover</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#111827',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  content: {
    flex: 1,
    paddingRight: 12,
  },
  brand: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  name: {
    color: '#1F2937',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  year: {
    color: '#4B5563',
    fontSize: 14,
    fontWeight: '700',
  },
  price: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '800',
  },
  removeButton: {
    width: 82,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEE2E2',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  removeButtonText: {
    color: '#B91C1C',
    fontSize: 13,
    fontWeight: '800',
  },
});
