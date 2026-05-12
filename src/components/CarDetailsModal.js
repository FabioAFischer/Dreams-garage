import React from 'react';
import { Modal, View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function CarDetailsModal({
  visible,
  car,
  onClose,
  onAddToWishlist,
  isAdded,
}) {
  if (!car) {
    return null;
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Image source={{ uri: car.image }} style={styles.image} />

          <Text style={styles.brand}>{car.brand}</Text>
          <Text style={styles.name}>{car.name}</Text>

          <View style={styles.infoRow}>
            <Text style={styles.year}>{car.year}</Text>
            <Text style={styles.price}>{car.price}</Text>
          </View>

          <Text style={styles.description}>{car.description}</Text>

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
              {isAdded ? 'Adicionado' : 'Adicionar a garagem'}
            </Text>
          </Pressable>

          <Pressable style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Fechar</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: 'rgba(17, 24, 39, 0.55)',
    paddingHorizontal: 16,
    paddingTop: 54,
  },
  content: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    elevation: 8,
    shadowColor: '#111827',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.18,
    shadowRadius: 16,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    marginBottom: 14,
  },
  brand: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  name: {
    color: '#1F2937',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  year: {
    color: '#4B5563',
    fontSize: 15,
    fontWeight: '700',
  },
  price: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '800',
  },
  description: {
    color: '#4B5563',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 12,
  },
  addButton: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 10,
    marginTop: 16,
  },
  addedButton: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  addedButtonText: {
    color: '#166534',
  },
  closeButton: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    marginTop: 10,
  },
  closeButtonText: {
    color: '#4B5563',
    fontSize: 14,
    fontWeight: '700',
  },
});
