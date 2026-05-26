import type {
  ApprovalState,
  RiskState,
  TransactionStatus,
  WalletEvent,
  WalletState
} from "../types/wallet";

export type Tone = "neutral" | "success" | "warning" | "danger" | "info";

export const walletStateLabel = (state: WalletState): string => {
  switch (state) {
    case "active":
      return "Active sandbox wallet";
    case "creating":
      return "Wallet creation in progress";
    case "review_required":
      return "Wallet review required";
    case "failed":
      return "Wallet setup failed";
    default:
      return "Wallet state requires review";
  }
};

export const transactionStatusLabel = (status: TransactionStatus): string => {
  switch (status) {
    case "settled":
      return "Settled";
    case "pending_approval":
      return "Pending approval";
    case "simulated":
      return "Simulated";
    case "failed":
      return "Failed";
    case "blocked":
      return "Blocked";
    default:
      return "Needs review";
  }
};

export const eventLabel = (event: WalletEvent): string => {
  switch (event) {
    case "customer.selected":
      return "Customer selected";
    case "account.onboarding_completed":
      return "Onboarding completed";
    case "wallet.created":
      return "Wallet created";
    case "deposit.address_displayed":
      return "Deposit address displayed";
    case "payment.simulated":
      return "Payment simulated";
    case "payment.approval_pending":
      return "Payment approval pending";
    case "payment.blocked":
      return "Payment blocked";
    case "support.recovery_available":
      return "Recovery support available";
    default:
      return "Reference event";
  }
};

export const riskLabel = (riskState: RiskState): string => {
  switch (riskState) {
    case "clear":
      return "Mock risk clear";
    case "review":
      return "Mock review required";
    case "blocked":
      return "Mock block";
    default:
      return "Mock review";
  }
};

export const approvalLabel = (approvalState: ApprovalState): string => {
  switch (approvalState) {
    case "not_required":
      return "No mock approval required";
    case "pending":
      return "Mock approval pending";
    case "blocked":
      return "Mock approval blocked";
    default:
      return "Mock approval review";
  }
};

export const toneForRisk = (riskState: RiskState): Tone => {
  if (riskState === "blocked") {
    return "danger";
  }

  if (riskState === "review") {
    return "warning";
  }

  return "success";
};

export const toneForTransaction = (status: TransactionStatus): Tone => {
  if (status === "settled") {
    return "success";
  }

  if (status === "blocked" || status === "failed") {
    return "danger";
  }

  if (status === "pending_approval") {
    return "warning";
  }

  return "info";
};
