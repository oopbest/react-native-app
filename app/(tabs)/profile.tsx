import { ProfileCard } from "@/components/profile-card";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useState } from "react";
import { Pressable, StyleSheet } from "react-native";

type Props = {};

export default function ProfileScreen({}: Props) {
  // สร้าง state ด้วย useState
  const [count, setCount] = useState(0);
  return (
    <>
      <ThemedView style={styles.container}>
        <ThemedText type="title">My Profile</ThemedText>
        <ProfileCard
          name="ชื่อของคุณ"
          role="React Native Developer"
          emoji="👨‍💻"
        />
        <ThemedView style={styles.infoSection}>
          <ThemedText type="subtitle">📊 Stats</ThemedText>
          <ThemedText>🔥 Day 1 of Learning React Native</ThemedText>
          <ThemedText>📱 1 App Created</ThemedText>
          <ThemedText>⭐ Infinite Potential!</ThemedText>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.container}>
        <ThemedText type="title">Counter: {count}</ThemedText>
        {/* ปุ่มกด — ใช้ Pressable */}
        <Pressable style={styles.button} onPress={() => setCount(count + 1)}>
          <ThemedText style={styles.buttonText}>กดเพิ่ม +1 🎯</ThemedText>
        </Pressable>
        <Pressable
          style={[styles.button, styles.resetButton]}
          onPress={() => setCount(0)}
        >
          <ThemedText style={styles.buttonText}>รีเซ็ต 🔄</ThemedText>
        </Pressable>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 60,
    gap: 16,
  },
  infoSection: {
    gap: 8,
    padding: 16,
    borderRadius: 12,
  },

  // เพิ่ม styles เหล่านี้
  button: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  resetButton: {
    backgroundColor: "#FF3B30",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
