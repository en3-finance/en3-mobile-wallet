import type {
  PaymentForm,
  PaymentSimulationResult,
  WalletAccount
} from "../types/wallet";

const money = (value: number): string => value.toFixed(2);

export const simulatePayment = (
  wallet: WalletAccount,
  form: PaymentForm
): PaymentSimulationResult => {
  const amount = Number.parseFloat(form.amount || "0");
  const balance = wallet.balances.find((item) => item.asset === form.asset) ?? wallet.balances[0];
  const available = Number.parseFloat(balance.available);
  const fee = Math.max(0.25, amount * 0.0006);
  const singleLimit = Number.parseFloat(wallet.limits.singlePayment);

  if (wallet.walletState !== "active") {
    return {
      ...form,
      estimatedFee: "0.00",
      riskState: "blocked",
      approvalState: "blocked",
      estimatedSettlement: "Unavailable while wallet setup is incomplete",
      availableAfterFee: money(Math.max(available, 0)),
      message: "Wallet is not active. This reference app does not create real payments."
    };
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    return {
      ...form,
      estimatedFee: "0.00",
      riskState: "blocked",
      approvalState: "blocked",
      estimatedSettlement: "Enter a positive mock payment amount",
      availableAfterFee: money(available),
      message: "Amount must be greater than zero before simulation can continue."
    };
  }

  if (amount + fee > available) {
    return {
      ...form,
      estimatedFee: money(fee),
      riskState: "blocked",
      approvalState: "blocked",
      estimatedSettlement: "Not available",
      availableAfterFee: money(available),
      message: "Amount exceeds the synthetic available balance."
    };
  }

  if (amount > singleLimit) {
    return {
      ...form,
      estimatedFee: money(fee),
      riskState: "review",
      approvalState: "pending",
      estimatedSettlement: "Pending mock operations approval",
      availableAfterFee: money(available - amount - fee),
      message: "Amount is above the mock single-payment limit and requires approval."
    };
  }

  return {
    ...form,
    estimatedFee: money(fee),
    riskState: wallet.simulationDefaults.riskState,
    approvalState: wallet.simulationDefaults.approvalState,
    estimatedSettlement: wallet.simulationDefaults.estimatedSettlement,
    availableAfterFee: money(available - amount - fee),
    message: "Simulation complete. No real funds move in this public reference app."
  };
};
