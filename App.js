import { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import * as Clipboard from "expo-clipboard";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { ToastProvider, useToast } from "react-native-toast-notifications";
import Header from "./src/components/Header";
import CarDetailsModal from "./src/components/CarDetailsModal";
import FeaturedCarsSection from "./src/components/FeaturedCarsSection";
import WishlistSection from "./src/components/WishlistSection";
import { cars } from "./src/data/cars";
import { loadWishlist, saveWishlist } from "./src/services/storage";

function MainApp() {
  const toast = useToast();
  const [selectedCar, setSelectedCar] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [copiedCarId, setCopiedCarId] = useState(null);

  useEffect(() => {
    async function fetchWishlist() {
      const storedWishlist = await loadWishlist();
      setWishlist(storedWishlist);
    }

    fetchWishlist();
  }, []);

  function isCarAdded(carId) {
    return wishlist.some((car) => car.id === carId);
  }

  async function handleAddToWishlist(car) {
    if (!car) {
      return;
    }

    if (isCarAdded(car.id)) {
      return;
    }

    const updatedWishlist = [...wishlist, car];

    setWishlist(updatedWishlist);
    await saveWishlist(updatedWishlist);
  }

  async function handleRemoveFromWishlist(carId) {
    const updatedWishlist = wishlist.filter((car) => car.id !== carId);

    setWishlist(updatedWishlist);
    await saveWishlist(updatedWishlist);
  }

  function handleOpenDetails(car) {
    setSelectedCar(car);
    setModalVisible(true);
  }

  function handleCloseDetails() {
    setModalVisible(false);
    setSelectedCar(null);
  }

  async function handleCopyCarName(car) {
    try {
      await Clipboard.setStringAsync(car.name);
      setCopiedCarId(car.id);

      toast.show("Nome do carro copiado!", {
        type: "success",
        placement: "top",
        duration: 2000,
        animationType: "slide-in",
      });

      setTimeout(() => {
        setCopiedCarId((currentId) =>
          currentId === car.id ? null : currentId,
        );
      }, 2000);
    } catch (error) {
      console.log("Erro ao copiar nome do carro:", error);

      toast.show("Nao foi possivel copiar o nome.", {
        type: "danger",
        placement: "top",
        duration: 2000,
        animationType: "slide-in",
      });
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header />

        <FeaturedCarsSection
          cars={cars}
          copiedCarId={copiedCarId}
          isCarAdded={isCarAdded}
          onViewDetails={handleOpenDetails}
          onAddToWishlist={handleAddToWishlist}
          onCopyName={handleCopyCarName}
        />

        <WishlistSection
          wishlist={wishlist}
          onRemove={handleRemoveFromWishlist}
        />
      </View>

      <CarDetailsModal
        visible={modalVisible}
        car={selectedCar}
        isAdded={selectedCar ? isCarAdded(selectedCar.id) : false}
        onClose={handleCloseDetails}
        onAddToWishlist={() => selectedCar && handleAddToWishlist(selectedCar)}
      />

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ToastProvider
      placement="top"
      offsetTop={0}
      swipeEnabled
      renderToast={(toast) => (
        <View
          style={[
            styles.toastNotification,
            toast.type === "danger" && styles.toastDanger,
          ]}
        >
          <Text style={styles.toastText}>{toast.message}</Text>
        </View>
      )}
    >
      <MainApp />
    </ToastProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  container: {
    flex: 1,
  },
  toastNotification: {
    width: "100%",
    minHeight: 54,
    justifyContent: "center",
    backgroundColor: "#000000ff",
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  toastDanger: {
    backgroundColor: "#DC2626",
  },
  toastText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
    textAlign: "center",
  },
});
