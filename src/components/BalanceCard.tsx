import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme/theme";
import type { Balance } from "../types/wallet";

interface BalanceCardProps {
  balance: Balance;
}

export function BalanceCard({ balance }: BalanceCardProps) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.label}>Available {balance.asset}</Text>
        <Text style={styles.amount}>{balance.available}</Text>
      </View>
      <View style={styles.side}>
        <Text style={styles.network}>{balance.network}</Text>
        <Text style={styles.pending}>{balance.pending} pending</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surfaceAlt,
    borderColor: "#C8E5DD",
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: theme.spacing.md,
    padding: theme.spacing.lg
  },
  label: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: "700"
  },
  amount: {
    color: theme.colors.text,
    fontSize: 34,
    fontWeight: "900",
    lineHeight: 40,
    marginTop: 4
  },
  side: {
    alignItems: "flex-end",
    justifyContent: "center"
  },
  network: {
    color: theme.colors.teal,
    fontSize: 14,
    fontWeight: "800"
  },
  pending: {
    color: theme.colors.muted,
    fontSize: 13,
    marginTop: 4
  }
});
