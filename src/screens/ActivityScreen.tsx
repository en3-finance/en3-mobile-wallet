import { ArrowDownLeft, ArrowUpRight, ClipboardList } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { Badge } from "../components/Badge";
import { Section } from "../components/Section";
import {
  eventLabel,
  riskLabel,
  toneForRisk,
  toneForTransaction,
  transactionStatusLabel
} from "../data/status";
import { theme } from "../theme/theme";
import type { Transaction } from "../types/wallet";

interface ActivityScreenProps {
  transactions: Transaction[];
}

export function ActivityScreen({ transactions }: ActivityScreenProps) {
  return (
    <View style={styles.stack}>
      <Section title="Transaction history" eyebrow="Synthetic lifecycle">
        <View style={styles.notice}>
          <ClipboardList color={theme.colors.teal} size={20} strokeWidth={2.4} />
          <Text style={styles.noticeText}>
            Activity is populated from mock data and mirrors shared public lifecycle events.
          </Text>
        </View>
        <View style={styles.list}>
          {transactions.map((transaction) => {
            const Icon = transaction.type === "deposit" ? ArrowDownLeft : ArrowUpRight;

            return (
              <View key={transaction.id} style={styles.item}>
                <View style={styles.iconWrap}>
                  <Icon color={theme.colors.teal} size={20} strokeWidth={2.4} />
                </View>
                <View style={styles.itemContent}>
                  <View style={styles.itemHeader}>
                    <Text style={styles.counterparty}>{transaction.counterparty}</Text>
                    <Text style={styles.amount}>
                      {transaction.amount} {transaction.asset}
                    </Text>
                  </View>
                  <Text style={styles.meta}>
                    {transaction.network} - {transaction.reference}
                  </Text>
                  <View style={styles.badges}>
                    <Badge label={eventLabel(transaction.event)} tone="neutral" />
                    <Badge label={transactionStatusLabel(transaction.status)} tone={toneForTransaction(transaction.status)} />
                    <Badge label={riskLabel(transaction.riskState)} tone={toneForRisk(transaction.riskState)} />
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: theme.spacing.lg
  },
  notice: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.md,
    flexDirection: "row",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md
  },
  noticeText: {
    color: theme.colors.text,
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20
  },
  list: {
    gap: theme.spacing.md
  },
  item: {
    alignItems: "flex-start",
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: theme.spacing.md,
    padding: theme.spacing.md
  },
  iconWrap: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.md,
    height: 40,
    justifyContent: "center",
    width: 40
  },
  itemContent: {
    flex: 1
  },
  itemHeader: {
    gap: theme.spacing.xs
  },
  counterparty: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900",
    lineHeight: 21
  },
  amount: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: "800"
  },
  meta: {
    color: theme.colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4
  },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm
  }
});
