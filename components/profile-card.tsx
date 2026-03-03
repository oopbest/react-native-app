import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet } from "react-native";

type ProfileCardProps = {
  name: string;
  role: string;
  emoji: string;
};

export function ProfileCard({ name, role, emoji }: ProfileCardProps) {
  return (
    <ThemedView style={styles.card}>
      <ThemedText style={styles.emoji}>{emoji}</ThemedText>
      <ThemedText type="subtitle">{name}</ThemedText>
      <ThemedText>{role}</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    marginVertical: 8,
  },
  emoji: {
    fontSize: 48,
  },
});
