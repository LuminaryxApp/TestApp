import { Colors } from "@/src/ui/theme/theme";
import React from "react";
import { StyleSheet, Text, useColorScheme, type TextProps } from "react-native";

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: "default" | "title" | "defaultSemiBold" | "subtitle" | "link";
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = "default",
  ...rest
}: ThemedTextProps) {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const color =
    (isDark ? darkColor : lightColor) ??
    (isDark ? Colors.dark.text : Colors.light.text);

  return <Text style={[{ color }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
    letterSpacing: 0.1,
  },
  title: {
    fontSize: 36,
    lineHeight: 44,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "700",
    letterSpacing: 0.2,
    opacity: 0.9,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
    textDecorationLine: "underline",
    letterSpacing: 0.2,
    opacity: 0.95,
  },
});