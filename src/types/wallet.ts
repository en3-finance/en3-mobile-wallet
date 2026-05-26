export type OnboardingState = "not_started" | "in_review" | "complete" | "rejected";
export type WalletState = "creating" | "active" | "review_required" | "failed";
export type RiskState = "clear" | "review" | "blocked";
export type ApprovalState = "not_required" | "pending" | "blocked";
export type TransactionStatus =
  | "settled"
  | "pending_approval"
  | "simulated"
  | "failed"
  | "blocked";
export type WalletEvent =
  | "customer.selected"
  | "account.onboarding_completed"
  | "wallet.created"
  | "deposit.address_displayed"
  | "payment.simulated"
  | "payment.approval_pending"
  | "payment.blocked"
  | "support.recovery_available";

export interface MockCustomer {
  id: string;
  displayName: string;
  customerType: "individual" | "business";
  relationship: string;
  onboardingState: OnboardingState;
  supportTier: string;
  recoveryStatus: "available" | "in_review" | "locked";
  lastVerifiedAt: string;
}

export interface Balance {
  asset: string;
  network: string;
  available: string;
  pending: string;
}

export interface DepositAddress {
  label: string;
  value: string;
  network: string;
  referenceOnly: boolean;
}

export interface WalletCreation {
  currentStep: string;
  completedSteps: string[];
  nextStep: string;
}

export interface PaymentSimulationDefaults {
  recipientLabel: string;
  recipientAddress: string;
  amount: string;
  asset: string;
  network: string;
  note: string;
  estimatedFee: string;
  riskState: RiskState;
  approvalState: ApprovalState;
  estimatedSettlement: string;
}

export interface SupportCase {
  topic: string;
  status: "open" | "available" | "resolved";
  message: string;
}

export interface WalletAccount {
  userId: string;
  walletId: string;
  onboardingState: OnboardingState;
  walletState: WalletState;
  walletCreation: WalletCreation;
  depositAddress: DepositAddress;
  balances: Balance[];
  limits: {
    singlePayment: string;
    dailyRemaining: string;
  };
  simulationDefaults: PaymentSimulationDefaults;
  supportCases: SupportCase[];
  latestTransactionStatus: TransactionStatus;
}

export interface Transaction {
  id: string;
  event: WalletEvent;
  type: "deposit" | "send" | "simulation";
  counterparty: string;
  asset: string;
  amount: string;
  network: string;
  status: TransactionStatus;
  riskState: RiskState;
  createdAt: string;
  reference: string;
}

export interface PaymentForm {
  recipientLabel: string;
  recipientAddress: string;
  amount: string;
  asset: string;
  network: string;
  note: string;
}

export interface PaymentSimulationResult extends PaymentForm {
  estimatedFee: string;
  riskState: RiskState;
  approvalState: ApprovalState;
  estimatedSettlement: string;
  availableAfterFee: string;
  message: string;
}
