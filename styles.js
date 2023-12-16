// styles.js
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    padding: 30,
    paddingHorizontal: 10,
    backgroundColor: "darkgrey",
  },

  card2: {
    flexDirection: "row",
    alignItems: "center",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    marginHorizontal: 3,
  },

  location: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 5,
    flex: 3,
    padding: 5,
  },
  mag: {
    fontSize: 15,
    fontStyle: "italic",
    marginBottom: 5,
    flex: 1,
    padding: 5,
  },
  date: {
    fontSize: 15,
    color: "black",
    marginBottom: 5,
    flex: 1,
    padding: 5,
  },
  title: {
    fontSize: 40,
    color: "#fc6603",
    paddingVertical: 8,
    marginBottom: 5,
    alignSelf: "flex-start",
  },
  card3: {
    flexDirection: "column",
    alignItems: "flex-start",
  },

  infoTitle: {
    fontSize: 23,
    marginVertical: 10,
    marginHorizontal: 8,
  },
  info: {
    fontSize: 15,
    marginBottom: 10,
  },
});

export default styles;
