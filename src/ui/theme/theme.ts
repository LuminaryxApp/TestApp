import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#11181C",
    background: "#FFFFFF",
    tint: "#0A7EA4",
    card: "rgba(0,0,0,0.04)",
    border: "rgba(0,0,0,0.10)",
    muted: "rgba(0,0,0,0.60)",
    accent: "#7AB4FF",
    accentLight: "rgba(120,180,255,0.15)",
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: "#7AB4FF",
    card: "rgba(255,255,255,0.06)",
    border: "rgba(255,255,255,0.14)",
    muted: "rgba(255,255,255,0.72)",
    accent: "#7AB4FF",
    accentLight: "rgba(120,180,255,0.15)",
  },
} as const;

export const Fonts = {
  rounded: Platform.select({
    ios: "System",
    android: "sans-serif-medium",
    default: "System",
  }),
  mono: Platform.select({
    ios: "Menlo",
    android: "monospace",
    default: "monospace",
  }),
} as const;