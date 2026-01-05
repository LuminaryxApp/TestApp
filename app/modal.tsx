import { Link } from "expo-router";
import { StyleSheet, useColorScheme, View } from "react-native";

import { ThemedText } from "@/src/ui/components/themed-text";
import { ThemedView } from "@/src/ui/components/themed-view";
import { Colors, Fonts } from "@/src/ui/theme/theme";

export default function ModalScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <ThemedText style={styles.icon}>📱</ThemedText>
        </View>
        
        <ThemedText type="title" style={[styles.title, { fontFamily: Fonts.rounded }]}>
          Modal Screen
        </ThemedText>
        
        <ThemedText style={styles.description}>
          This is a modal presentation. You can dismiss it by tapping the link below or using the back gesture.
        </ThemedText>

        <Link href="/" dismissTo style={styles.link}>
          <ThemedView style={[styles.linkButton, isDark && styles.linkButtonDark]}>
            <ThemedText type="defaultSemiBold" style={styles.linkText}>
              Go to home screen
            </ThemedText>
          </ThemedView>
        </Link>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  content: {
    alignItems: "center",
    maxWidth: 400,
    width: "100%",
    gap: 20,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(120,180,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    textAlign: "center",
    marginBottom: 8,
  },
  description: {
    textAlign: "center",
    opacity: 0.8,
    lineHeight: 24,
    fontSize: 15,
  },
  link: {
    width: "100%",
    marginTop: 8,
  },
  linkButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "rgba(120,180,255,0.5)",
    backgroundColor: "rgba(120,180,255,0.12)",
    shadowColor: "rgba(120,180,255,0.3)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  linkButtonDark: {
    borderColor: "rgba(120,180,255,0.6)",
    backgroundColor: "rgba(120,180,255,0.18)",
  },
  linkText: {
    color: Colors.dark.tint,
    fontSize: 15,
    letterSpacing: 0.3,
  },
});