import { Activity, Home, LifeBuoy, Send, UserCheck } from "lucide-react-native";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { Badge } from "./src/components/Badge";
import { TabBar, type TabItem } from "./src/components/TabBar";
import { mockCustomer, mockTransactions, mockWallet } from "./src/data/mockData";
import { ActivityScreen } from "./src/screens/ActivityScreen";
import { OverviewScreen } from "./src/screens/OverviewScreen";
import { SendScreen } from "./src/screens/SendScreen";
import { SupportScreen } from "./src/screens/SupportScreen";
import { theme } from "./src/theme/theme";

type TabKey = "overview" | "send" | "activity" | "support";

const tabs: TabItem<TabKey>[] = [
  { key: "overview", label: "Overview", icon: Home },
  { key: "send", label: "Send", icon: Send },
  { key: "activity", label: "Activity", icon: Activity },
  { key: "support", label: "Support", icon: LifeBuoy }
];

export default function App() {
  const [customerSelected, setCustomerSelected] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  const screen = (() => {
    switch (activeTab) {
      case "send":
        return <SendScreen wallet={mockWallet} />;
      case "activity":
        return <ActivityScreen transactions={mockTransactions} />;
      case "support":
        return <SupportScreen customer={mockCustomer} wallet={mockWallet} />;
      case "overview":
      default:
        return <OverviewScreen customer={mockCustomer} wallet={mockWallet} />;
    }
  })();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View>
              <Text style={styles.brand}>SandBank Wallet Preview</Text>
              <Text style={styles.subtitle}>
                Public mobile UX preview with synthetic SandBank data only
              </Text>
            </View>
            <Badge label="Sandbox reference" tone="info" />
          </View>

          {!customerSelected ? (
            <View style={styles.selector}>
              <View style={styles.selectorIcon}>
                <UserCheck color={theme.colors.teal} size={30} strokeWidth={2.4} />
              </View>
              <Text style={styles.selectorTitle}>Select mock customer</Text>
              <Text style={styles.selectorText}>
                Continue as {mockCustomer.displayName} to preview account, wallet, payment,
                activity, and support states. No real funds, live endpoints, signing material,
                or production systems are used.
              </Text>
              <Pressable style={styles.primaryButton} onPress={() => setCustomerSelected(true)}>
                <UserCheck color={theme.colors.white} size={20} strokeWidth={2.5} />
                <Text style={styles.primaryText}>Continue with demo customer</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <TabBar tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
              <View style={styles.screen}>{screen}</View>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: theme.colors.background,
    flex: 1
  },
  scroll: {
    flexGrow: 1,
    padding: theme.spacing.lg
  },
  container: {
    alignSelf: "center",
    gap: theme.spacing.lg,
    maxWidth: 720,
    width: "100%"
  },
  header: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: theme.spacing.md,
    justifyContent: "space-between",
    paddingTop: theme.spacing.lg
  },
  brand: {
    color: theme.colors.text,
    fontSize: 30,
    fontWeight: "900",
    lineHeight: 36
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 4
  },
  selector: {
    alignItems: "flex-start",
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    gap: theme.spacing.md,
    padding: theme.spacing.xl,
    ...theme.shadow
  },
  selectorIcon: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.md,
    height: 56,
    justifyContent: "center",
    width: 56
  },
  selectorTitle: {
    color: theme.colors.text,
    fontSize: 26,
    fontWeight: "900",
    lineHeight: 32
  },
  selectorText: {
    color: theme.colors.muted,
    fontSize: 16,
    lineHeight: 23
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: theme.colors.teal,
    borderRadius: theme.radius.sm,
    flexDirection: "row",
    gap: theme.spacing.sm,
    justifyContent: "center",
    minHeight: 50,
    paddingHorizontal: theme.spacing.lg,
    width: "100%"
  },
  primaryText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "900"
  },
  screen: {
    paddingBottom: theme.spacing.xxl
  }
});
