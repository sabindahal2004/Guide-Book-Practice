import React, { useState, useEffect, useCallback } from "react";
import { View, Text } from "react-native";
import * as Font from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { FONTFAMILY } from "../theme/theme";

SplashScreen.preventAutoHideAsync(); // Keep splash visible until ready

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        await Font.loadAsync({
          [FONTFAMILY.devanagari_black]: require("../../assets/fonts/Devanagari-Black.ttf"),
          [FONTFAMILY.devanagari_bold]: require("../../assets/fonts/Devanagari-Bold.ttf"),
          [FONTFAMILY.devanagari_light]: require("../../assets/fonts/Devanagari-Light.ttf"),
          [FONTFAMILY.devanagari_medium]: require("../../assets/fonts/Devanagari-Medium.ttf"),
          [FONTFAMILY.devanagari_semibold]: require("../../assets/fonts/Devanagari-SemiBold.ttf"),
          [FONTFAMILY.devanagari_regular]: require("../../assets/fonts/Devanagari-Regular.ttf"),
          [FONTFAMILY.devanagari_thin]: require("../../assets/fonts/Devanagari-Thin.ttf"),
        });
        setFontsLoaded(true);
      } catch (e) {
        console.warn(e);
      }
    };
    load();
  }, []); // empty dependency → runs once

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync(); // Hide splash after fonts loaded
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <View
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      onLayout={onLayoutRootView}
    >
      <Text style={{ fontFamily: FONTFAMILY.devanagari_black, fontSize: 24 }}>नेपाली गाइड</Text>
      <Text style={{ fontFamily: "devanagari-bold", fontSize: 50 }}>नेपाली गाइड</Text>
    </View>
  );
}
