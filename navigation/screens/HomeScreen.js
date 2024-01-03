import * as React from "react";
import QuakeCard from "../../quakeCard";
import { useState, useEffect } from "react";
import { View, Text, RefreshControl } from "react-native";
import styles from "../../styles";
import { StyleSheet, FlatList } from "react-native";
import { fetchData, fetchUsgsData } from "../../api";

export default function HomeScreen({ navigation }) {
  const [quakes, setQuakes] = useState([]);
  const [refresh, setRefresh] = useState(false);

  const pullMe = () => {
    setRefresh(true);

    setTimeout(() => {
      setRefresh(false);
    }, 4000);
  };
  useEffect(() => {
    fetchData(setQuakes);
    fetchUsgsData(setQuakes);
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        refreshControl={
          <RefreshControl refreshing={refresh} onRefresh={() => pullMe()} />
        }
        data={quakes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <QuakeCard item={item} />}
      ></FlatList>
    </View>
  );
}
