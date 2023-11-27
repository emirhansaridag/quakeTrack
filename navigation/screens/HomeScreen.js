import * as React from "react";
import QuakeCard from "../../quakeCard";
import { useState, useEffect } from "react";
import { View, Text } from "react-native";
import styles from "../../styles";
import { StyleSheet, FlatList } from "react-native";
import { fetchData } from "../../api";

export default function HomeScreen({ navigation }) {
  const [quakes, setQuakes] = useState([]);

  useEffect(() => {
    fetchData(setQuakes);
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={quakes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <QuakeCard item={item} />}
      ></FlatList>
    </View>
  );
}
