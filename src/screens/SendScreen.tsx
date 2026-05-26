import { AlertTriangle, CheckCircle2, SendHorizonal } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Badge } from "../components/Badge";
import { InfoRow } from "../components/InfoRow";
import { Section } from "../components/Section";
import { approvalLabel, riskLabel, toneForRisk } from "../data/status";
import { simulatePayment } from "../data/simulation";
import { theme } from "../theme/theme";
import type { PaymentForm, WalletAccount } from "../types/wallet";

interface SendScreenProps {
  wallet: WalletAccount;
}

export function SendScreen({ wallet }: SendScreenProps) {
  const defaults = wallet.simulationDefaults;
  const [form, setForm] = useState<PaymentForm>({
    recipientLabel: defaults.recipientLabel,
    recipientAddress: defaults.recipientAddress,
    amount: defaults.amount,
    asset: defaults.asset,
    network: defaults.network,
    note: defaults.note
  });
  const [hasSimulated, setHasSimulated] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const simulation = useMemo(() => simulatePayment(wallet, form), [form, wallet]);
  const canSubmit = hasSimulated && simulation.approvalState !== "blocked";

  const updateForm = (key: keyof PaymentForm, value: string) => {
    setSubmitted(false);
    setHasSimulated(false);
    setForm((current) => ({ ...current, [key]: value }));
  };

  return (
    <View style={styles.stack}>
      <Section title="Stablecoin payment" eyebrow="Mock send">
        <View style={styles.mockNotice}>
          <AlertTriangle color={theme.colors.amber} size={20} strokeWidth={2.4} />
          <Text style={styles.mockText}>
            This form only simulates a payment. It never signs or submits a real transaction.
          </Text>
        </View>

        <TextInput
          accessibilityLabel="Recipient"
          onChangeText={(value) => updateForm("recipientLabel", value)}
          placeholder="Recipient"
          style={styles.input}
          value={form.recipientLabel}
        />
        <TextInput
          accessibilityLabel="Recipient sandbox address"
          autoCapitalize="none"
          onChangeText={(value) => updateForm("recipientAddress", value)}
          placeholder="Sandbox address"
          style={[styles.input, styles.monoInput]}
          value={form.recipientAddress}
        />
        <View style={styles.row}>
          <TextInput
            accessibilityLabel="Amount"
            keyboardType="decimal-pad"
            onChangeText={(value) => updateForm("amount", value)}
            placeholder="Amount"
            style={[styles.input, styles.flexInput]}
            value={form.amount}
          />
          <TextInput
            accessibilityLabel="Asset"
            autoCapitalize="characters"
            onChangeText={(value) => updateForm("asset", value)}
            placeholder="Asset"
            style={[styles.input, styles.assetInput]}
            value={form.asset}
          />
        </View>
        <TextInput
          accessibilityLabel="Network"
          onChangeText={(value) => updateForm("network", value)}
          placeholder="Network"
          style={styles.input}
          value={form.network}
        />
        <TextInput
          accessibilityLabel="Note"
          onChangeText={(value) => updateForm("note", value)}
          placeholder="Payment note"
          style={styles.input}
          value={form.note}
        />

        <Pressable style={styles.primaryButton} onPress={() => setHasSimulated(true)}>
          <SendHorizonal color={theme.colors.white} size={19} strokeWidth={2.4} />
          <Text style={styles.primaryText}>Run mock simulation</Text>
        </Pressable>
      </Section>

      {hasSimulated ? (
        <Section title="Simulation result" eyebrow="Reference risk state">
          <View style={styles.badgeRow}>
            <Badge label={riskLabel(simulation.riskState)} tone={toneForRisk(simulation.riskState)} />
            <Badge
              label={approvalLabel(simulation.approvalState)}
              tone={simulation.approvalState === "pending" ? "warning" : "info"}
            />
          </View>
          <InfoRow label="Estimated fee" value={`${simulation.estimatedFee} ${simulation.asset}`} />
          <InfoRow label="Estimated settlement" value={simulation.estimatedSettlement} />
          <InfoRow label="Synthetic balance after fee" value={`${simulation.availableAfterFee} ${simulation.asset}`} />
          <Text style={styles.resultMessage}>{simulation.message}</Text>
          <Pressable
            disabled={!canSubmit}
            onPress={() => setSubmitted(true)}
            style={[styles.secondaryButton, !canSubmit && styles.disabledButton]}
          >
            <CheckCircle2
              color={canSubmit ? theme.colors.teal : theme.colors.muted}
              size={19}
              strokeWidth={2.4}
            />
            <Text style={[styles.secondaryText, !canSubmit && styles.disabledText]}>
              Show approval state
            </Text>
          </Pressable>
        </Section>
      ) : null}

      {submitted ? (
        <Section title="Approval pending" eyebrow="Mock operations">
          <Badge label="No real funds moved" tone="warning" />
          <Text style={styles.pendingText}>
            The payment is shown as pending approval so reviewers can inspect the account
            experience. Production policy enforcement and signing are private En3 systems.
          </Text>
        </Section>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: theme.spacing.lg
  },
  mockNotice: {
    alignItems: "center",
    backgroundColor: "#FFF4DE",
    borderRadius: theme.radius.md,
    flexDirection: "row",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md
  },
  mockText: {
    color: theme.colors.text,
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20
  },
  input: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    color: theme.colors.text,
    fontSize: 16,
    marginBottom: theme.spacing.sm,
    minHeight: 48,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10
  },
  monoInput: {
    fontFamily: "Courier",
    fontSize: 14
  },
  row: {
    flexDirection: "row",
    gap: theme.spacing.sm
  },
  flexInput: {
    flex: 1
  },
  assetInput: {
    width: 110
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: theme.colors.teal,
    borderRadius: theme.radius.sm,
    flexDirection: "row",
    gap: theme.spacing.sm,
    justifyContent: "center",
    minHeight: 50,
    paddingHorizontal: theme.spacing.lg
  },
  primaryText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "900"
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm
  },
  resultMessage: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 22,
    marginTop: theme.spacing.md
  },
  secondaryButton: {
    alignItems: "center",
    borderColor: theme.colors.teal,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: theme.spacing.sm,
    justifyContent: "center",
    marginTop: theme.spacing.lg,
    minHeight: 48
  },
  secondaryText: {
    color: theme.colors.teal,
    fontSize: 15,
    fontWeight: "900"
  },
  disabledButton: {
    borderColor: theme.colors.border
  },
  disabledText: {
    color: theme.colors.muted
  },
  pendingText: {
    color: theme.colors.text,
    fontSize: 15,
    lineHeight: 22,
    marginTop: theme.spacing.md
  }
});
