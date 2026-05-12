import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CarCard from './CarCard';

export default function FeaturedCarsSection({
  cars,
  copiedCarId,
  isCarAdded,
  onAddToWishlist,
  onCopyName,
  onViewDetails,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carros em destaque</Text>

      <FlatList
        data={cars}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CarCard
            car={item}
            isAdded={isCarAdded(item.id)}
            isCopied={copiedCarId === item.id}
            onViewDetails={() => onViewDetails(item)}
            onAddToWishlist={() => onAddToWishlist(item)}
            onCopyName={() => onCopyName(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
  },
  title: {
    color: '#1F2937',
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 12,
    paddingHorizontal: 24,
  },
  listContent: {
    paddingLeft: 24,
    paddingRight: 8,
    paddingBottom: 16,
  },
});
