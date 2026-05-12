import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import EmptyWishlist from './EmptyWishlist';
import WishCarItem from './WishCarItem';

export default function WishlistSection({ wishlist, onRemove }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Minha garagem dos sonhos</Text>
        <Text style={styles.subtitle}>
          Carros adicionados a sua lista de desejos.
        </Text>
      </View>

      {wishlist.length === 0 ? (
        <View style={styles.emptyContent}>
          <EmptyWishlist />
        </View>
      ) : (
        <FlatList
          data={wishlist}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <WishCarItem
              car={item}
              onRemove={() => onRemove(item.id)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 4,
  },
  title: {
    color: '#1F2937',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 15,
    marginTop: -8,
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  emptyContent: {
    flex: 1,
    paddingHorizontal: 24,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
});
