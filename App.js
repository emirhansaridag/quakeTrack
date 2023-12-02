// App.js
import React, { useState, useEffect } from "react";
import MainContainer from "./navigation/MainContainer";

export default function App() {
  const [userLocation, setUserLocation] = useState();

  useEffect(() => {
    const getPermissions = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Please grant location permissions");
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});
      setUserLocation(currentLocation);
      console.log("Location:");
      console.log(currentLocation);
    };
    getPermissions();
  }, []);
  return <MainContainer />;
}
