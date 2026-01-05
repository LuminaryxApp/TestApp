import ParallaxScrollView from "@/src/ui/components/parallax-scroll-view";
import React, { useCallback, useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, TextInput, useColorScheme } from "react-native";

import { IconSymbol } from "@/src/ui/components/icon-symbol";
import { ThemedText } from "@/src/ui/components/themed-text";
import { ThemedView } from "@/src/ui/components/themed-view";
import { Fonts } from "@/src/ui/theme/theme";

import {
  DbUser,
  getCurrentUserId,
  listUsers,
  login,
  register,
  setCurrentUserId,
} from "@/src/lib/authDb";

export default function TabTwoScreen() {
  const [users, setUsers] = useState<DbUser[]>([]);
  const [currentId, setCurrentId] = useState<number | null>(null);
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [pw1, setPw1] = useState("");
  const [pw2, setPw2] = useState("");
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const load = useCallback(() => {
    (async () => {
      const u = await listUsers();
      const cid = await getCurrentUserId();
      setUsers(u);
      setCurrentId(cid);
    })().catch(() => {});
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function submit() {
    try {
      if (mode === "register") {
        if (pw1 !== pw2) return Alert.alert("Passwords", "Passwords do not match");
        await register(email, pw1);
        Alert.alert("Success", "Account created and logged in.");
      } else {
        await login(email, pw1);
        Alert.alert("Success", "Logged in.");
      }

      setEmail("");
      setPw1("");
      setPw2("");
      load();
    } catch (e: any) {
      Alert.alert("Error", e?.message ?? "Something went wrong");
    }
  }

  async function pickUser(id: number) {
    await setCurrentUserId(id);
    setCurrentId(id);
    Alert.alert("Selected", "Index tab will welcome this user.");
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="person.2.fill"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={[styles.title, { fontFamily: Fonts.rounded }]}>
          Accounts
        </ThemedText>

        <Pressable onPress={load} style={styles.refreshBtn}>
          <IconSymbol name="arrow.clockwise" size={18} color="#7AB4FF" />
          <ThemedText type="defaultSemiBold" style={styles.refreshText}>Refresh</ThemedText>
        </Pressable>
      </ThemedView>

      <ThemedView style={[styles.card, { backgroundColor: isDark ? "rgba(21,23,24,0.95)" : "rgba(255,255,255,0.95)" }]}>
        <ThemedView style={styles.tabContainer}>
          <Pressable
            onPress={() => setMode("login")}
            style={[styles.tabBtn, mode === "login" && styles.tabBtnActive]}
          >
            <ThemedText 
              type="defaultSemiBold" 
              style={[styles.tabText, mode === "login" && styles.tabTextActive]}
            >
              Login
            </ThemedText>
          </Pressable>
          <Pressable
            onPress={() => setMode("register")}
            style={[styles.tabBtn, mode === "register" && styles.tabBtnActive]}
          >
            <ThemedText 
              type="defaultSemiBold" 
              style={[styles.tabText, mode === "register" && styles.tabTextActive]}
            >
              Register
            </ThemedText>
          </Pressable>
        </ThemedView>

        <ThemedText style={styles.modeDescription}>
          {mode === "register"
            ? "Create an account (stored locally in SQLite)."
            : "Login to an existing local account."}
        </ThemedText>

        <ThemedView style={styles.inputGroup}>
          <ThemedText style={styles.label}>Email</ThemedText>
          <TextInput
            value={email}
            onChangeText={setEmail}
            onFocus={() => setFocusedInput("email")}
            onBlur={() => setFocusedInput(null)}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="you@example.com"
            placeholderTextColor="rgba(255,255,255,0.5)"
            selectionColor="rgba(120,180,255,0.9)"
            style={[
              styles.input,
              { backgroundColor: isDark ? "rgba(30,32,34,1)" : "rgba(250,250,250,1)" },
              focusedInput === "email" && styles.inputFocused,
            ]}
          />
        </ThemedView>

        <ThemedView style={styles.inputGroup}>
          <ThemedText style={styles.label}>Password</ThemedText>
          <TextInput
            value={pw1}
            onChangeText={setPw1}
            onFocus={() => setFocusedInput("pw1")}
            onBlur={() => setFocusedInput(null)}
            secureTextEntry
            autoCapitalize="none"
            placeholder="••••••••"
            placeholderTextColor="rgba(255,255,255,0.5)"
            selectionColor="rgba(120,180,255,0.9)"
            style={[
              styles.input,
              { backgroundColor: isDark ? "rgba(30,32,34,1)" : "rgba(250,250,250,1)" },
              focusedInput === "pw1" && styles.inputFocused,
            ]}
          />
        </ThemedView>

        {mode === "register" ? (
          <ThemedView style={styles.inputGroup}>
            <ThemedText style={styles.label}>Confirm Password</ThemedText>
            <TextInput
              value={pw2}
              onChangeText={setPw2}
              onFocus={() => setFocusedInput("pw2")}
              onBlur={() => setFocusedInput(null)}
              secureTextEntry
              autoCapitalize="none"
              placeholder="••••••••"
              placeholderTextColor="rgba(255,255,255,0.5)"
              selectionColor="rgba(120,180,255,0.9)"
              style={[
                styles.input,
                { backgroundColor: isDark ? "rgba(30,32,34,1)" : "rgba(250,250,250,1)" },
                focusedInput === "pw2" && styles.inputFocused,
              ]}
            />
          </ThemedView>
        ) : null}

        <Pressable onPress={submit} style={styles.submitBtn}>
          <ThemedText type="defaultSemiBold" style={styles.submitBtnText}>
            {mode === "register" ? "Create Account" : "Login"}
          </ThemedText>
        </Pressable>
      </ThemedView>

      <ThemedView style={styles.sectionHeader}>
        <IconSymbol name="person.3.fill" size={18} color="#7AB4FF" />
        <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
          Accounts in Database
        </ThemedText>
      </ThemedView>

      {users.length === 0 ? (
        <ThemedView style={styles.emptyState}>
          <IconSymbol name="tray" size={32} color="rgba(255,255,255,0.4)" />
          <ThemedText style={styles.emptyStateText}>
            No accounts yet. Create one above.
          </ThemedText>
        </ThemedView>
      ) : (
        <ThemedView style={styles.userList}>
          {users.map((u) => {
            const isCurrent = currentId === u.id;
            return (
              <Pressable
                key={u.id}
                onPress={() => pickUser(u.id)}
                style={[
                  styles.userRow, 
                  { backgroundColor: isDark ? "rgba(21,23,24,0.95)" : "rgba(255,255,255,0.95)" },
                  isCurrent && styles.userRowCurrent,
                ]}
              >
                <ThemedView style={styles.userRowContent}>
                  <ThemedView style={[styles.userAvatar, isCurrent && styles.userAvatarCurrent]}>
                    <ThemedText style={styles.userAvatarText} type="defaultSemiBold">
                      {u.email[0].toUpperCase()}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.userInfo}>
                    <ThemedView style={styles.userHeader}>
                      <ThemedText type="defaultSemiBold" style={styles.userEmail}>
                        {u.email}
                      </ThemedText>
                      {isCurrent && (
                        <ThemedView style={styles.currentBadge}>
                          <ThemedText style={styles.currentBadgeText} type="defaultSemiBold">
                            Current
                          </ThemedText>
                        </ThemedView>
                      )}
                    </ThemedView>
                    <ThemedText style={styles.userDate}>
                      Created: {new Date(u.created_at_ms).toLocaleString()}
                    </ThemedText>
                    {!isCurrent && (
                      <ThemedText style={styles.userHint}>Tap to select</ThemedText>
                    )}
                  </ThemedView>
                </ThemedView>
              </Pressable>
            );
          })}
        </ThemedView>
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  title: {
    fontSize: 36,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  refreshBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "rgba(120,180,255,0.4)",
    backgroundColor: "rgba(120,180,255,0.08)",
  },
  refreshText: {
    fontSize: 14,
  },
  card: {
    marginTop: 12,
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    gap: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  tabContainer: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: "rgba(255,255,255,0.04)",
    padding: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  tabBtnActive: {
    backgroundColor: "rgba(120,180,255,0.20)",
    borderWidth: 1,
    borderColor: "rgba(120,180,255,0.5)",
  },
  tabText: {
    fontSize: 14,
    opacity: 0.7,
  },
  tabTextActive: {
    opacity: 1,
    fontWeight: "700",
  },
  modeDescription: {
    opacity: 0.75,
    fontSize: 14,
    lineHeight: 20,
    marginTop: -4,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontWeight: "700",
    fontSize: 13,
    letterSpacing: 0.3,
    opacity: 0.9,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    color: "#fff",
    fontSize: 15,
  },
  inputFocused: {
    borderColor: "rgba(120,180,255,0.6)",
    backgroundColor: "rgba(120,180,255,0.12)",
    shadowColor: "rgba(120,180,255,0.3)",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  submitBtn: {
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "rgba(120,180,255,0.65)",
    backgroundColor: "rgba(120,180,255,0.18)",
    marginTop: 8,
    shadowColor: "rgba(120,180,255,0.4)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  submitBtnText: {
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.3,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    gap: 12,
  },
  emptyStateText: {
    opacity: 0.6,
    fontSize: 14,
    textAlign: "center",
  },
  userList: {
    gap: 12,
  },
  userRow: {
    padding: 18,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.12)",
  },
  userRowCurrent: {
    borderColor: "rgba(120,180,255,0.6)",
    backgroundColor: "rgba(120,180,255,0.10)",
    shadowColor: "rgba(120,180,255,0.3)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  userRowContent: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(120,180,255,0.15)",
    borderWidth: 1.5,
    borderColor: "rgba(120,180,255,0.3)",
  },
  userAvatarCurrent: {
    backgroundColor: "rgba(120,180,255,0.25)",
    borderColor: "rgba(120,180,255,0.6)",
  },
  userAvatarText: {
    fontSize: 18,
    fontWeight: "800",
  },
  userInfo: {
    flex: 1,
    gap: 4,
  },
  userHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
  },
  userEmail: {
    fontSize: 16,
    fontWeight: "700",
  },
  currentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "rgba(120,180,255,0.25)",
    borderWidth: 1,
    borderColor: "rgba(120,180,255,0.5)",
  },
  currentBadgeText: {
    fontSize: 10,
    letterSpacing: 0.5,
  },
  userDate: {
    opacity: 0.65,
    fontSize: 12,
  },
  userHint: {
    opacity: 0.6,
    fontSize: 12,
    fontStyle: "italic",
  },
});