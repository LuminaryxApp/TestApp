import React, { type ReactNode } from "react";
import { ScrollView, StyleSheet, useColorScheme, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "@/src/ui/theme/theme";

type Props = {
  headerImage?: ReactNode | null;
  headerBackgroundColor?: { light: string; dark: string };
  children: ReactNode;
  headerHeight?: number;
};

export default function ParallaxScrollView({
  headerImage = null,
  headerBackgroundColor = { light: "#D0D0D0", dark: "#353636" },
  headerHeight = 220,
  children,
}: Props) {
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const isDark = scheme === "dark";

  const bg = isDark ? headerBackgroundColor.dark : headerBackgroundColor.light;
  const showHeader = headerImage != null;
  const backgroundColor = isDark ? Colors.dark.background : Colors.light.background;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor }]} edges={["top"]}>
      <ScrollView
        style={[styles.scroll, { backgroundColor }]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: 32 + insets.bottom },
        ]}
      >
        {showHeader ? (
          <View style={[styles.header, { backgroundColor: bg, height: headerHeight }]}>
            <View style={styles.headerImageWrap}>{headerImage}</View>
            <View style={styles.headerGradient} />
          </View>
        ) : null}

        <View style={[styles.body, !showHeader && styles.bodyNoHeader]}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  header: {
    overflow: "hidden",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    position: "relative",
  },
  headerImageWrap: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  headerGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 16,
  },
  bodyNoHeader: {
    paddingTop: 24,
  },
});