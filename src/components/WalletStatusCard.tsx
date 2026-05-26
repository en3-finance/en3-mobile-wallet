import { CheckCircle2, Clock3 } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { walletStateLabel } from "../data/status";
import { theme } from "../theme/theme";
import type { WalletAccount } from "../types/wallet";
import { Badge } from "./Badge";

interface WalletStatusCardProps {
  wallet: WalletAccount;
}

export function WalletStatusCard({ wallet }: WalletStatusCardProps) {
  const Icon = wallet.walletState === "active" ? CheckCircle2 : Clock3;

  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <Icon color={theme.colors.teal} size={22} strokeWidth={2.5} />
      </View>
      <View style={styles.content}>
        <Badge
          label={walletStateLabel(wallet.walletState)}
          tone={wallet.walletState === "active" ? "success" : "warning"}
        />
        <Text style={styles.title}>{wallet.walletCreation.currentStep}</Text>
        <Text style={styles.text}>{wallet.walletCreation.nextStep}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "flex-start",
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: theme.spacing.md,
    padding: theme.spacing.lg
  },
  iconWrap: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.md,
    height: 42,
    justifyContent: "center",
    width: 42
  },
  content: {
    flex: 1,
    gap: theme.spacing.sm
  },
  title: {
    color: theme.colors.text,
    fontSize: 17,
    fontWeight: "800",
    lineHeight: 23
  },
  text: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 20
  }
});
