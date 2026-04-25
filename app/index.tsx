import React from "react";
import { TextInput } from "react-native";
import Screen from "./components/Screen";

export default function App() {
  return (
    <Screen>
      <TextInput autoFocus placeholder="Enter your name" />
    </Screen>
  );
}
