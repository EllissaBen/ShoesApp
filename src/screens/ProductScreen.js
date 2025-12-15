import React from "react";
import { useNavigation } from "@react-navigation/native";
import {
  FlatList,
  Image,
  Text,
  StyleSheet,
  Pressable,
  View,
} from "react-native";
import products from "../data/products";
import { useSelector, useDispatch } from "react-redux";
import { productsSlice } from "../store/productsSlice";

const ProductScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  return (
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => {
            dispatch(productsSlice.actions.setSelectedProduct(item.id));
            navigation.navigate("Product Detail");
          }}
          style={styles.itemContainer}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
        </Pressable>
      )}
      numColumns={2}
      key={2}
      keyExtractor={(item) => item.id}
    />
  );
  /*const navigation = useNavigation();*/

  /*return (
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => navigation.navigate("Product Detail", { id: item.id })}
          style={styles.itemContainer}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>${item.price}</Text>
          </View>
        </Pressable>
      )}
      numColumns={2}
      keyExtractor={(item) => item.id}
    />
  );*/
};

export default ProductScreen;

const styles = StyleSheet.create({
  itemContainer: {
    width: "50%",
    padding: 5,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 10,
  },
  info: {
    alignItems: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
  },
  price: {
    fontSize: 14,
    color: "gray",
  },
});
