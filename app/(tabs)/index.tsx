import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, View, useColorScheme } from "react-native";

import { IconSymbol } from "@/src/ui/components/icon-symbol";
import ParallaxScrollView from "@/src/ui/components/parallax-scroll-view";
import { ThemedText } from "@/src/ui/components/themed-text";
import { ThemedView } from "@/src/ui/components/themed-view";
import { Fonts } from "@/src/ui/theme/theme";

import { getCurrentUser, logout } from "@/src/lib/authDb";

function initialsFromEmail(email: string) {
  const base = (email ?? "").split("@")[0] ?? "";
  const parts = base.split(/[._-]+/).filter(Boolean);
  const a = (parts[0]?.[0] ?? base[0] ?? "").toUpperCase();
  const b = (parts[1]?.[0] ?? base[1] ?? "").toUpperCase();
  return (a + b).trim() || "U";
}

export default function TabOneScreen() {
  const router = useRouter();
  const [welcome, setWelcome] = useState<string>("");
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const refresh = useCallback(async () => {
    const u = await getCurrentUser();
    setWelcome(u?.email ?? "");
  }, []);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      (async () => {
        try {
          const u = await getCurrentUser();
          if (!alive) return;
          setWelcome(u?.email ?? "");
        } catch {}
      })();
      return () => {
        alive = false;
      };
    }, [])
  );

  const isLoggedIn = !!welcome;
  const initials = useMemo(() => (welcome ? initialsFromEmail(welcome) : "👋"), [welcome]);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={null as any}
    >
      <View pointerEvents="none" style={styles.blobA} />
      <View pointerEvents="none" style={styles.blobB} />
      <View pointerEvents="none" style={styles.blobC} />

      <ThemedView style={styles.headerSection}>
        <ThemedView style={styles.greetingContainer}>
          <ThemedText type="title" style={[styles.h1, { fontFamily: Fonts.rounded }]}>
            {isLoggedIn ? "Welcome back" : "Welcome"}
          </ThemedText>
          <ThemedText style={styles.sub}>
            {isLoggedIn ? "You're signed in locally on this device." : "Create an account or sign in to continue."}
          </ThemedText>
        </ThemedView>
      </ThemedView>

      {isLoggedIn ? (
        <ThemedView style={[styles.profileCard, { backgroundColor: isDark ? "rgba(21,23,24,0.95)" : "rgba(255,255,255,0.95)" }]}>
          <ThemedView style={styles.profileHeader}>
            <ThemedView style={styles.avatarLarge}>
              <ThemedText style={styles.avatarLargeText} type="defaultSemiBold">
                {initials}
              </ThemedText>
            </ThemedView>
            <ThemedView style={styles.profileInfo}>
              <ThemedText style={styles.profileLabel} type="defaultSemiBold">
                Signed in as
              </ThemedText>
              <ThemedText style={styles.profileEmail}>{welcome}</ThemedText>
              <ThemedView style={[styles.statusBadge, styles.statusBadgeActive]}>
                <View style={styles.statusDotLarge} />
                <ThemedText style={styles.statusBadgeText} type="defaultSemiBold">
                  Active Session
                </ThemedText>
              </ThemedView>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.infoRow}>
            <ThemedView style={styles.infoItem}>
              <IconSymbol name="person.2.fill" size={20} color="#7AB4FF" />
              <ThemedView style={styles.infoTextContainer}>
                <ThemedText style={styles.infoLabel} type="defaultSemiBold">
                  Local Storage
                </ThemedText>
                <ThemedText style={styles.infoValue}>SQLite Database</ThemedText>
              </ThemedView>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.divider} />

          <ThemedView style={styles.actionButtons}>
            <Pressable
              onPress={() => router.push("/(tabs)/explore")}
              style={({ pressed }) => [styles.actionButton, styles.actionButtonSecondary, pressed && styles.pressed]}
            >
              <IconSymbol name="person.2.fill" size={18} color="#7AB4FF" />
              <ThemedText type="defaultSemiBold" style={styles.actionButtonText}>
                Switch Account
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={async () => {
                await logout();
                await refresh();
              }}
              style={({ pressed }) => [styles.actionButton, styles.actionButtonDanger, pressed && styles.pressed]}
            >
              <IconSymbol name="arrow.clockwise" size={18} color="#FF7878" />
              <ThemedText type="defaultSemiBold" style={styles.actionButtonDangerText}>
                Sign Out
              </ThemedText>
            </Pressable>
          </ThemedView>
        </ThemedView>
      ) : (
        <ThemedView style={[styles.welcomeCard, { backgroundColor: isDark ? "rgba(21,23,24,0.95)" : "rgba(255,255,255,0.95)" }]}>
          <ThemedView style={styles.welcomeIconContainer}>
            <ThemedView style={styles.welcomeIcon}>
              <IconSymbol name="person.2.fill" size={48} color="#7AB4FF" />
            </ThemedView>
          </ThemedView>

          <ThemedText style={styles.welcomeTitle} type="defaultSemiBold">
            Get Started
          </ThemedText>
          <ThemedText style={styles.welcomeDescription}>
            Create a local account to get started. Your data is stored securely on this device.
          </ThemedText>

          <ThemedView style={styles.welcomeActions}>
            <Pressable
              onPress={() => router.push("/(tabs)/explore")}
              style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
            >
              <IconSymbol name="person.2.fill" size={20} color="#fff" />
              <ThemedText style={styles.primaryButtonText} type="defaultSemiBold">
                Create Account
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={() => router.push("/(tabs)/explore")}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
            >
              <IconSymbol name="person.2.fill" size={18} color="#7AB4FF" />
              <ThemedText type="defaultSemiBold" style={styles.secondaryButtonText}>
                View Accounts
              </ThemedText>
            </Pressable>
          </ThemedView>
        </ThemedView>
      )}

      <ThemedView style={[styles.infoCard, { backgroundColor: isDark ? "rgba(21,23,24,0.95)" : "rgba(255,255,255,0.95)" }]}>
        <ThemedView style={styles.infoCardHeader}>
          <ThemedView style={styles.infoCardIcon}>
            <ThemedText style={styles.infoCardIconText}>
              {isLoggedIn ? "💡" : "🚀"}
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.infoCardContent}>
            <ThemedText type="defaultSemiBold" style={styles.infoCardTitle}>
              {isLoggedIn ? "Pro Tip" : "Quick Start"}
            </ThemedText>
            <ThemedText style={styles.infoCardText}>
              {isLoggedIn
                ? "You can manage multiple local accounts and switch between them instantly. All data is stored securely on your device."
                : "Create your first account in the Accounts tab. Your credentials are stored locally using SQLite encryption."}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>

      {isLoggedIn && (
        <ThemedView style={[styles.featuresCard, { backgroundColor: isDark ? "rgba(21,23,24,0.95)" : "rgba(255,255,255,0.95)" }]}>
          <ThemedText type="defaultSemiBold" style={styles.featuresTitle}>
            Features
          </ThemedText>
          <ThemedView style={styles.featuresList}>
            <ThemedView style={styles.featureItem}>
              <ThemedView style={styles.featureIcon}>
                <IconSymbol name="person.2.fill" size={18} color="#7AB4FF" />
              </ThemedView>
              <ThemedText style={styles.featureText}>Secure local storage</ThemedText>
            </ThemedView>
            <ThemedView style={styles.featureItem}>
              <ThemedView style={styles.featureIcon}>
                <IconSymbol name="person.2.fill" size={18} color="#7AB4FF" />
              </ThemedView>
              <ThemedText style={styles.featureText}>Multiple accounts</ThemedText>
            </ThemedView>
            <ThemedView style={styles.featureItem}>
              <ThemedView style={styles.featureIcon}>
                <IconSymbol name="person.2.fill" size={18} color="#7AB4FF" />
              </ThemedView>
              <ThemedText style={styles.featureText}>Quick account switching</ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  blobA: {
    position: "absolute",
    top: -30,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 999,
    backgroundColor: "rgba(120,180,255,0.20)",
    transform: [{ rotate: "18deg" }],
    shadowColor: "rgba(120,180,255,0.3)",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 40,
  },
  blobB: {
    position: "absolute",
    top: 100,
    left: -70,
    width: 260,
    height: 260,
    borderRadius: 999,
    backgroundColor: "rgba(255,120,220,0.15)",
    transform: [{ rotate: "-10deg" }],
    shadowColor: "rgba(255,120,220,0.3)",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 50,
  },
  blobC: {
    position: "absolute",
    top: 250,
    right: 20,
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: "rgba(120,255,200,0.12)",
    transform: [{ rotate: "25deg" }],
  },

  headerSection: {
    marginBottom: 24,
  },
  greetingContainer: {
    gap: 10,
  },
  h1: {
    fontSize: 38,
    fontWeight: "900",
    letterSpacing: -0.8,
    lineHeight: 44,
  },
  sub: {
    opacity: 0.85,
    lineHeight: 24,
    fontSize: 16,
  },

  profileCard: {
    padding: 24,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    gap: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
    marginBottom: 20,
  },
  profileHeader: {
    flexDirection: "row",
    gap: 18,
    alignItems: "flex-start",
  },
  avatarLarge: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2.5,
    borderColor: "rgba(120,180,255,0.6)",
    backgroundColor: "rgba(120,180,255,0.18)",
    shadowColor: "rgba(120,180,255,0.5)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 6,
  },
  avatarLargeText: {
    fontSize: 24,
    fontWeight: "900",
  },
  profileInfo: {
    flex: 1,
    gap: 8,
  },
  profileLabel: {
    opacity: 0.7,
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  profileEmail: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.5,
    gap: 8,
    marginTop: 4,
  },
  statusBadgeActive: {
    borderColor: "rgba(120,180,255,0.6)",
    backgroundColor: "rgba(120,180,255,0.12)",
  },
  statusDotLarge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(120,180,255,1)",
    shadowColor: "rgba(120,180,255,0.8)",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  statusBadgeText: {
    fontSize: 13,
    fontWeight: "700",
  },
  infoRow: {
    gap: 12,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 16,
    backgroundColor: "rgba(120,180,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(120,180,255,0.15)",
  },
  infoTextContainer: {
    flex: 1,
    gap: 2,
  },
  infoLabel: {
    fontSize: 13,
    opacity: 0.9,
  },
  infoValue: {
    fontSize: 14,
    opacity: 0.75,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
    marginVertical: 4,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1.5,
  },
  actionButtonSecondary: {
    borderColor: "rgba(120,180,255,0.5)",
    backgroundColor: "rgba(120,180,255,0.10)",
  },
  actionButtonDanger: {
    borderColor: "rgba(255,120,120,0.6)",
    backgroundColor: "rgba(255,120,120,0.10)",
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: "700",
  },
  actionButtonDangerText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FF7878",
  },

  welcomeCard: {
    padding: 28,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    gap: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
    marginBottom: 20,
    alignItems: "center",
  },
  welcomeIconContainer: {
    marginBottom: 8,
  },
  welcomeIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(120,180,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(120,180,255,0.3)",
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 8,
  },
  welcomeDescription: {
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.8,
    textAlign: "center",
    marginBottom: 8,
  },
  welcomeActions: {
    width: "100%",
    gap: 12,
    marginTop: 8,
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "rgba(120,180,255,0.65)",
    backgroundColor: "rgba(120,180,255,0.20)",
    shadowColor: "rgba(120,180,255,0.4)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
    color: "#fff",
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.18)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "700",
  },

  infoCard: {
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    gap: 14,
    marginBottom: 20,
  },
  infoCardHeader: {
    flexDirection: "row",
    gap: 14,
    alignItems: "flex-start",
  },
  infoCardIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,220,100,0.15)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,220,100,0.25)",
  },
  infoCardIconText: {
    fontSize: 20,
  },
  infoCardContent: {
    flex: 1,
    gap: 6,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 2,
  },
  infoCardText: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },

  featuresCard: {
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    gap: 16,
    marginBottom: 20,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  featuresList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: "rgba(120,180,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(120,180,255,0.12)",
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(120,180,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  featureText: {
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
});