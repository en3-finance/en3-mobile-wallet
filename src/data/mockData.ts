import walletJson from "../../mock/mobile-wallet-state.json";
import transactionsJson from "../../mock/transactions.json";
import userJson from "../../mock/user.json";
import type { MockCustomer, Transaction, WalletAccount } from "../types/wallet";

export const mockCustomer = userJson as MockCustomer;
export const mockWallet = walletJson as WalletAccount;
export const mockTransactions = transactionsJson as Transaction[];

export const primaryBalance = mockWallet.balances[0];
