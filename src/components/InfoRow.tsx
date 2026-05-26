import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme/theme";

interface InfoRowProps {
  label: string;
  value: string;
  mono?: boolean;
}

export function InfoRow({ label, value, mono = false }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, mono && styles.mono]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderTopColor: theme.colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 4,
    paddingVertical: 12
  },
  label: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: "600"
  },
  value: {
    color: theme.colors.text,
    fontSize: 16,
    lineHeight: 22
  },
  mono: {
    fontFamily: "Courier",
    fontSize: 14
  }
});
