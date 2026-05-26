import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme/theme";
import type { Tone } from "../data/status";

const toneStyles: Record<Tone, { backgroundColor: string; color: string }> = {
  neutral: { backgroundColor: "#EEF2F0", color: theme.colors.text },
  success: { backgroundColor: "#E8F6EE", color: theme.colors.green },
  warning: { backgroundColor: "#FFF4DE", color: theme.colors.amber },
  danger: { backgroundColor: "#FDECEC", color: theme.colors.red },
  info: { backgroundColor: "#EAF1FF", color: theme.colors.blue }
};

interface BadgeProps {
  label: string;
  tone?: Tone;
}

export function Badge({ label, tone = "neutral" }: BadgeProps) {
  const colors = toneStyles[tone];

  return (
    <View style={[styles.badge, { backgroundColor: colors.backgroundColor }]}>
      <Text style={[styles.label, { color: colors.color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: theme.radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  label: {
    fontSize: 12,
    fontWeight: "700"
  }
});
