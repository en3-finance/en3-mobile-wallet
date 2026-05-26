import { Building2, ShieldCheck } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { BalanceCard } from "../components/BalanceCard";
import { Badge } from "../components/Badge";
import { InfoRow } from "../components/InfoRow";
import { Section } from "../components/Section";
import { WalletStatusCard } from "../components/WalletStatusCard";
import { theme } from "../theme/theme";
import type { MockCustomer, WalletAccount } from "../types/wallet";

interface OverviewScreenProps {
  customer: MockCustomer;
  wallet: WalletAccount;
}

export function OverviewScreen({ customer, wallet }: OverviewScreenProps) {
  return (
    <View style={styles.stack}>
      <Section title="Account overview" eyebrow="Mock customer">
        <View style={styles.customerHeader}>
          <View style={styles.avatar}>
            <Building2 color={theme.colors.teal} size={24} strokeWidth={2.4} />
          </View>
          <View style={styles.customerText}>
            <Text style={styles.name}>{customer.displayName}</Text>
            <Text style={styles.meta}>{customer.relationship}</Text>
          </View>
        </View>
        <View style={styles.badges}>
          <Badge label="Onboarding complete" tone="success" />
          <Badge label="Public mock data" tone="info" />
        </View>
        <InfoRow label="Support tier" value={customer.supportTier} />
        <InfoRow label="Last mock verification" value={customer.lastVerifiedAt} />
      </Section>

      <Section title="Wallet status" eyebrow="Sandbox wallet">
        <WalletStatusCard wallet={wallet} />
      </Section>

      <Section title="Balance" eyebrow="Stablecoin account">
        {wallet.balances.map((balance) => (
          <View key={`${balance.asset}-${balance.network}`} style={styles.balanceGap}>
            <BalanceCard balance={balance} />
          </View>
        ))}
      </Section>

      <Section title="Deposit" eyebrow="Sandbox address">
        <View style={styles.notice}>
          <ShieldCheck color={theme.colors.teal} size={20} strokeWidth={2.4} />
          <Text style={styles.noticeText}>
            This address is synthetic and shown only for the public SandBank preview.
          </Text>
        </View>
        <InfoRow label="Network" value={wallet.depositAddress.network} />
        <InfoRow label={wallet.depositAddress.label} value={wallet.depositAddress.value} mono />
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: theme.spacing.lg
  },
  customerHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: theme.spacing.md
  },
  avatar: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.md,
    height: 48,
    justifyContent: "center",
    width: 48
  },
  customerText: {
    flex: 1
  },
  name: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: "900",
    lineHeight: 27
  },
  meta: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 2
  },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md
  },
  balanceGap: {
    marginBottom: theme.spacing.sm
  },
  notice: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.md,
    flexDirection: "row",
    gap: theme.spacing.sm,
    padding: theme.spacing.md
  },
  noticeText: {
    color: theme.colors.text,
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20
  }
});
