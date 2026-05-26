import { Headphones, KeyRound, ShieldQuestion } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { Badge } from "../components/Badge";
import { InfoRow } from "../components/InfoRow";
import { Section } from "../components/Section";
import { theme } from "../theme/theme";
import type { MockCustomer, WalletAccount } from "../types/wallet";

interface SupportScreenProps {
  customer: MockCustomer;
  wallet: WalletAccount;
}

export function SupportScreen({ customer, wallet }: SupportScreenProps) {
  return (
    <View style={styles.stack}>
      <Section title="Support" eyebrow="Customer help">
        <View style={styles.heroRow}>
          <View style={styles.iconWrap}>
            <Headphones color={theme.colors.teal} size={23} strokeWidth={2.4} />
          </View>
          <View style={styles.heroText}>
            <Text style={styles.title}>Bank support workflow</Text>
            <Text style={styles.text}>
              Reference support states are shown without exposing production operations.
            </Text>
          </View>
        </View>
        <InfoRow label="Support tier" value={customer.supportTier} />
        <InfoRow label="Recovery status" value={customer.recoveryStatus.replace("_", " ")} />
      </Section>

      <Section title="Recovery" eyebrow="Support workflow">
        <View style={styles.warning}>
          <KeyRound color={theme.colors.red} size={20} strokeWidth={2.4} />
          <Text style={styles.warningText}>
            This public app never shows recovery secrets, signing material, or production
            account operations.
          </Text>
        </View>
        <View style={styles.caseList}>
          {wallet.supportCases.map((item) => (
            <View key={item.topic} style={styles.caseItem}>
              <ShieldQuestion color={theme.colors.teal} size={20} strokeWidth={2.4} />
              <View style={styles.caseBody}>
                <Text style={styles.caseTitle}>{item.topic}</Text>
                <Text style={styles.text}>{item.message}</Text>
                <Badge label={item.status} tone={item.status === "open" ? "warning" : "success"} />
              </View>
            </View>
          ))}
        </View>
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: theme.spacing.lg
  },
  heroRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: theme.spacing.md
  },
  iconWrap: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.md,
    height: 44,
    justifyContent: "center",
    width: 44
  },
  heroText: {
    flex: 1
  },
  title: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "900",
    lineHeight: 24
  },
  text: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4
  },
  warning: {
    alignItems: "center",
    backgroundColor: "#FDECEC",
    borderRadius: theme.radius.md,
    flexDirection: "row",
    gap: theme.spacing.sm,
    padding: theme.spacing.md
  },
  warningText: {
    color: theme.colors.text,
    flex: 1,
    fontSize: 14,
    fontWeight: "800",
    lineHeight: 20
  },
  caseList: {
    gap: theme.spacing.md,
    marginTop: theme.spacing.md
  },
  caseItem: {
    alignItems: "flex-start",
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: theme.spacing.md,
    padding: theme.spacing.md
  },
  caseBody: {
    flex: 1,
    gap: theme.spacing.sm
  },
  caseTitle: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900"
  }
});
