// App.js
import React, { useState, useEffect } from "react";
import { StyleSheet, View, FlatList } from "react-native";
import QuakeCard from "./quakeCard";
import { fetchData } from "./api";
import styles from "./styles";
import MainContainer from "./navigation/MainContainer";

export default function App() {
  return <MainContainer />;
}
