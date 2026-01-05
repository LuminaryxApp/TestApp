import { Colors } from "@/src/ui/theme/theme";
import React from "react";
import { useColorScheme, View, type ViewProps } from "react-native";

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...props }: ThemedViewProps) {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const backgroundColor =
    (isDark ? darkColor : lightColor) ??
    (isDark ? Colors.dark.background : Colors.light.background);

  return <View style={[{ backgroundColor }, style]} {...props} />;
}