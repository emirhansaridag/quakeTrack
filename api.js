// api.js
import axios from "axios";
import React, { useState, useEffect } from "react";

export const fetchData = (setQuakes) => {
  const today = new Date();
  const todayFormatted = today.toISOString().split("T")[0];

  const quakeAPI = `https://www.seismicportal.eu/fdsnws/event/1/query?limit=50&start=${todayFormatted}&end=${todayFormatted}&format=json`;

  axios
    .get(quakeAPI)
    .then((response) => {
      const quakes = response.data.features.filter(
        (feature) =>
          (feature.properties.lat < 49 || feature.properties.lat > 25) &&
          (feature.properties.lon > -125 || feature.properties.lon < -67)
      );
      setQuakes(quakes);
    })
    .catch((err) => console.log(err));
};

export const fetchUsgsData = (setQuakes) => {
  const today = new Date();
  const todayFormatted = today.toISOString().split("T")[0];
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayFormatted = yesterday.toISOString().split("T")[0];

  const usgsAPI = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${yesterdayFormatted}&endtime=${todayFormatted}&limit=50`;
  axios
    .get(usgsAPI)
    .then((response) => {
      if (response.data.features && response.data.features.length > 0) {
        const filteredQuakes = response.data.features
          .filter(
            (feature) =>
              feature.geometry.coordinates[1] < 49 ||
              feature.geometry.coordinates[1] > 25
          )
          .filter(
            (feature) =>
              feature.geometry.coordinates[0] > -125 ||
              feature.geometry.coordinates[0] < -67
          );

        if (filteredQuakes.length > 0) {
          setQuakes((prevQuakes) => [...prevQuakes, ...filteredQuakes]);
        }
      }
    })
    .catch((err) => console.log(err));
};
