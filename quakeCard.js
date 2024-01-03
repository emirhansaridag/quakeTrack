// QuakeCard.js
import React from "react";
import { View, Text } from "react-native";
import { fetchLocationForEarthquake } from "./api";
import styles from "./styles";

export default function QuakeCard({ item }) {
  const date = new Date(item.properties.time);
  const formattedDate = date.toISOString();
  const formattedHours = formattedDate.split("T")[1].split(".")[0];

  return (
    <View style={styles.card}>
      <View style={styles.card2}>
        <Text style={styles.location}>
          {item.properties.flynn_region || item.properties.place}
        </Text>
        <Text style={styles.mag}>mag: {item.properties.mag}</Text>
        <Text style={styles.date}>{formattedHours}</Text>
      </View>
    </View>
  );
}
