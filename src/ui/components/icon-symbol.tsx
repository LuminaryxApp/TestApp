import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Platform } from "react-native";

function mapSFSymbolToIonicon(name: string): keyof typeof Ionicons.glyphMap {
  switch (name) {
    case "house.fill":
      return "home";
    case "person.2.fill":
      return "people";
    case "person.3.fill":
      return "people";
    case "arrow.clockwise":
      return "refresh";
    case "tray":
      return "archive";
    case "chevron.left.forwardslash.chevron.right":
      return "code-slash";
    default:
      return "help-circle";
  }
}

type Props = {
  name: string;
  size?: number;
  color?: string;
  style?: any;
};

export function IconSymbol({ name, size = 24, color = "#fff", style }: Props) {
  const iconName = Platform.OS === "ios" ? mapSFSymbolToIonicon(name) : mapSFSymbolToIonicon(name);
  return <Ionicons name={iconName} size={size} color={color} style={style} />;
}