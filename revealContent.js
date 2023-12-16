import React, { useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import styles from "./styles";

const RevealContent = ({ onTitleClick, titleLabel, content }) => {
  const [showText, setShowText] = useState(false);

  const handleTitleClick = () => {
    setShowText(!showText);
    onTitleClick();
  };

  return (
    <View>
      <Text style={styles.infoTitle} onPress={handleTitleClick}>
        {titleLabel}
      </Text>
      {showText && <Text style={styles.info}>{content}</Text>}
    </View>
  );
};

export default RevealContent;
