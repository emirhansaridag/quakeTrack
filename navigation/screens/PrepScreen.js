import * as React from "react";
import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import { TouchableOpacity, ScrollView, Animated } from "react-native";
import { Button, Text, View } from "react-native";
import styles from "../../styles";
import RevealContent from "../../revealContent";
import { SafeAreaView } from "react-native";

export default function PrepScreen({ navigation }) {
  const handleTitleClick = () => {
    console.log("Title clicked");
  };
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>What to Do Before</Text>
        <View style={styles.card3}>
          <SafeAreaView>
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Create an Emergency Plan"
              content="Establish a family emergency plan with meeting points and communication strategies."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Emergency Kit"
              content="Prepare a kit with water, non-perishable food, first aid supplies, flashlight, and important documents."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Secure Heavy Furniture"
              content="Anchor furniture to walls to prevent it from falling during an earthquake."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Practice 'Drop, Cover, and Hold On'"
              content="Teach and practice earthquake safety techniques with family members."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Stay Informed"
              content="Stay updated on earthquake risks and local emergency information."
            />
          </SafeAreaView>
        </View>
        <Text style={styles.title}>What to Do During</Text>
        <View style={styles.card3}>
          <SafeAreaView>
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Drop, Cover, and Hold On"
              content="Take cover under a sturdy piece of furniture or protect your head and neck with your arms if cover is not available."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Stay Indoors"
              content="Remain inside and move away from windows and heavy furniture."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Avoid Doorways"
              content="Doorways do not provide adequate protection."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="If Outside, Move to Open Area"
              content="Move away from buildings, streetlights, and other potential hazards."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="If Driving, Pull Over"
              content="Pull over to a safe location away from overpasses and bridges."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Stay Calm"
              content="Keep calm and reassure others around you, especially children."
            />
          </SafeAreaView>
        </View>
        <Text style={styles.title}>What to Do After</Text>
        <View style={styles.card3}>
          <SafeAreaView>
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Check for Injuries"
              content="Assess and address injuries promptly."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Be Aware of Aftershocks"
              content="Stay alert for aftershocks; take cover if necessary."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Check for Hazards"
              content="Look for gas leaks, fires, or structural damage; evacuate if needed."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Listen to Emergency Broadcasts"
              content="Stay tuned for updates and follow instructions from authorities."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Stay Informed"
              content="Stay updated on earthquake risks and local emergency information."
            />
            <RevealContent
              onTitleClick={handleTitleClick}
              titleLabel="Follow Local Authorities' Instructions"
              content="Follow the instructions of local authorities and emergency services. They will provide guidance on what to do and where to go for assistance."
            />
          </SafeAreaView>
        </View>
      </View>
    </ScrollView>
  );
}
