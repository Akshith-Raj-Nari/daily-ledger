import * as Device from "expo-device";
import {
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useRef, useState, type ComponentRef } from "react";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { WebBadge } from "@/components/web-badge";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

import { Link } from "expo-router";

function getDevMenuHint() {
  if (Platform.OS === "web") {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === "android" ? "cmd+m (or ctrl+m)" : "cmd+d";
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  const [focusInput, setFocusInput] = useState(false);
  const inputRef = useRef<ComponentRef<typeof TextInput> | null>(null);

  useEffect(() => {
    const subscription = Keyboard.addListener("keyboardDidHide", () => {
      inputRef.current?.blur();
    });

    return () => subscription.remove();
  }, []);

  const dismissInput = () => {
    Keyboard.dismiss();
    inputRef.current?.blur();
  };

  return (
    <ThemedView style={styles.container}>
      <Pressable style={styles.dismissibleContent} onPress={dismissInput}>
        <SafeAreaView style={styles.safeArea}>
          <ThemedText type="title">Daily Ledger</ThemedText>
          <ThemedText type="caption">
            Track your transactions with ease
          </ThemedText>

          <ThemedView style={styles.container}>
            <ThemedText type="label">Name:</ThemedText>
            <TextInput
              ref={inputRef}
              placeholder="Enter your name"
              placeholderTextColor="#999999"
              onFocus={() => setFocusInput(true)}
              onBlur={() => setFocusInput(false)}
              style={[styles.textInput, focusInput && styles.textInputFocused]}
            />
          </ThemedView>
          <Link
            href="/about"
            style={{ textDecorationLine: "underline", color: "white" }}
          >
            About page
          </Link>
          {Platform.OS === "web" && <WebBadge />}
        </SafeAreaView>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  dismissibleContent: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    alignItems: "center",
    gap: Spacing.lg,
    paddingBottom: BottomTabInset + Spacing.lg,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: Spacing.xl,
    gap: Spacing.xl,
  },
  title: {
    textAlign: "center",
  },
  code: {
    textTransform: "uppercase",
  },
  stepContainer: {
    gap: Spacing.lg,
    alignSelf: "stretch",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    borderRadius: Spacing.xl,
  },
  textInput: {
    color: "white",
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 16,
    padding: 8,
    marginBottom: 16,
    height: 40,
    width: "80%",
    letterSpacing: 0.48,
    
  },
  textInputFocused: {
    borderColor: "white",
  },
});
