import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function CarCard({
  car,
  onViewDetails,
  onAddToWishlist,
  onCopyName,
  isAdded,
  isCopied,
}) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: car.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.brand}>{car.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {car.name}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.year}>{car.year}</Text>
          <Text style={styles.price}>{car.price}</Text>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.viewButton} onPress={onViewDetails}>
            <Text style={styles.viewButtonText}>Ver</Text>
          </Pressable>

          <Pressable
            style={[styles.addButton, isAdded && styles.addedButton]}
            onPress={onAddToWishlist}
          >
            <Text
              style={[
                styles.addButtonText,
                isAdded && styles.addedButtonText,
              ]}
            >
              {isAdded ? 'Adicionado' : 'Adicionar'}
            </Text>
          </Pressable>

          <Pressable
            style={styles.copyButton}
            onPress={() => onCopyName?.()}
            hitSlop={8}
          >
            <Text style={styles.copyButtonText}>
              {isCopied ? 'Copiado' : 'Copiar'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 220,
    minHeight: 300,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginRight: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#111827',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  image: {
    width: '100%',
    height: 115,
    backgroundColor: '#E5E7EB',
  },
  content: {
    flex: 1,
    padding: 12,
  },
  brand: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  name: {
    color: '#1F2937',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  year: {
    color: '#4B5563',
    fontSize: 13,
    fontWeight: '600',
  },
  price: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 'auto',
    paddingTop: 12,
    gap: 6,
  },
  viewButton: {
    flex: 1,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
  },
  viewButtonText: {
    color: '#374151',
    fontSize: 12,
    fontWeight: '800',
  },
  addButton: {
    flex: 1.35,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#374151',
    borderRadius: 8,
  },
  addedButton: {
    backgroundColor: '#16A34A',
    borderWidth: 1,
    borderColor: '#16A34A',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  addedButtonText: {
    color: '#FFFFFF',
  },
  copyButton: {
    flex: 1,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  copyButtonText: {
    color: '#4B5563',
    fontSize: 11,
    fontWeight: '700',
  },
});
