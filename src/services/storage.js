import AsyncStorage from '@react-native-async-storage/async-storage';

const WISHLIST_STORAGE_KEY = '@garagem_dos_sonhos:wishlist';

export async function saveWishlist(wishlist) {
  try {
    const data = JSON.stringify(wishlist);
    await AsyncStorage.setItem(WISHLIST_STORAGE_KEY, data);
  } catch (error) {
    console.log('Erro ao salvar lista de desejos:', error);
  }
}

export async function loadWishlist() {
  try {
    const data = await AsyncStorage.getItem(WISHLIST_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Erro ao carregar lista de desejos:', error);
    return [];
  }
}
