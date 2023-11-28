// api.js
import axios from "axios";
import React, { useState, useEffect } from "react";
import styles from "./styles";

export const fetchLocationForEarthquake = (earthquake) => {
  const [location, setLocation] = useState("");
  const latitude = earthquake.geometry.coordinates[1];
  const longitude = earthquake.geometry.coordinates[0];
  const locAPI = `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/reverseGeocode?f=pjson&featureTypes=&location=${longitude},${latitude}`;

  axios
    .get(locAPI)
    .then((loc) => {
      setLocation(loc.data.address.LongLabel);
    })
    .catch((err) => console.log(err));

  return location;
};

export const fetchData = (setQuakes) => {
  const today = new Date();
  const todayFormatted = today.toISOString().split("T")[0];

  const quakeAPI = `https://www.seismicportal.eu/fdsnws/event/1/query?limit=100&start=${todayFormatted}&end=${todayFormatted}&format=json`;

  axios
    .get(quakeAPI)
    .then((response) => {
      setQuakes(response.data.features);
    })
    .catch((err) => console.log(err));
};
