import React from "react";
import { View, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  children: React.ReactNode;
  center?: boolean;
  padding?: number;
  gap?: number;
};

export default function ScreenWrapper({
  children,
  center = false,
  padding = 20,
  gap = 0,
}: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      <View
        style={[
          styles.container,
          {
            padding,
            gap,
            justifyContent: center ? "center" : "flex-start",
            alignItems: center ? "center" : "stretch",
          },
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#121212",
  },
  container: {
    flex: 1,
  },
});