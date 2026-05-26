import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme/theme";

interface SectionProps {
  title: string;
  eyebrow?: string;
  children: ReactNode;
}

export function Section({ title, eyebrow, children }: SectionProps) {
  return (
    <View style={styles.section}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    padding: theme.spacing.lg,
    ...theme.shadow
  },
  eyebrow: {
    color: theme.colors.teal,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0,
    marginBottom: 6,
    textTransform: "uppercase"
  },
  title: {
    color: theme.colors.text,
    fontSize: 19,
    fontWeight: "800",
    lineHeight: 25
  },
  content: {
    marginTop: theme.spacing.md
  }
});
