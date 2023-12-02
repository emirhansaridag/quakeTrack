import * as React from "react";
import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import MapView, { Callout, Marker, PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";
import { fetchData } from "../../api";

let locationsOfInterest = [
  {
    title: "First",
    location: {
      latitude: -27.2,
      longitude: 145,
    },
    description: "My First Marker",
  },
  {
    title: "Second",
    location: {
      latitude: -30.2,
      longitude: 150,
    },
    description: "My Second Marker",
  },
];

export default function DetailsScreen({ navigation }) {
  const [quakes, setQuakes] = useState([]);

  useEffect(() => {
    fetchData(setQuakes);
  }, []);

  const showLocationsOfInterest = () => {
    return quakes.map((item, index) => {
      const date = new Date(item.properties.time);
      const formattedDate = date.toISOString();
      const formattedHours = formattedDate.split("T")[1].split(".")[0];
      return (
        <Marker
          key={index}
          coordinate={{
            latitude: item.geometry.coordinates[1],
            longitude: item.geometry.coordinates[0],
          }}
          title={item.properties.flynn_region}
          description={
            formattedHours + " mag: " + item.properties.mag.toString()
          }
        />
      );
    });
  };
  return (
    <View style={styles.container}>
      {
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={{
            latitude: -26.852691607783505,
            latitudeDelta: 27.499085419977938,
            longitude: 148.1104129487327,
            longitudeDelta: 15.952148000000022,
          }}
        >
          {showLocationsOfInterest()}
        </MapView>
      }
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  map: {
    width: "100%",
    height: "100%",
  },
  mapOverlay: {
    position: "absolute",
    bottom: 50,
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderRadius: 5,
    padding: 16,
    left: "25%",
    width: "50%",
    textAlign: "center",
  },
});
