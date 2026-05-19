import { PublicKey, SystemProgram, SYSVAR_RENT_PUBKEY } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID } from "@solana/spl-token";

export interface VaultState {
  owner: PublicKey;
  tokenAccount: PublicKey;
  bump: number;
  isLocked: boolean;
  totalDeposited: bigint;
}

export class Vault {
  private state: VaultState;

  constructor(owner: PublicKey, tokenAccount: PublicKey, bump: number) {
    this.state = {
      owner,
      tokenAccount,
      bump,
      isLocked: false,
      totalDeposited: 0n,
    };
  }

  initialize(): VaultState {
    return this.state;
  }

  deposit(amount: bigint): void {
    if (this.state.isLocked) {
      throw new Error("Vault is locked");
    }
    if (amount <= 0n) {
      throw new Error("Invalid amount");
    }
    this.state.totalDeposited += amount;
  }

  withdraw(amount: bigint): void {
    if (this.state.isLocked) {
      throw new Error("Vault is locked");
    }
    if (amount <= 0n) {
      throw new Error("Invalid amount");
    }
    if (this.state.totalDeposited < amount) {
      throw new Error("Insufficient funds");
    }
    this.state.totalDeposited -= amount;
  }

  lock(): void {
    if (this.state.isLocked) {
      throw new Error("Vault is already locked");
    }
    this.state.isLocked = true;
  }

  unlock(): void {
    if (!this.state.isLocked) {
      throw new Error("Vault is not locked");
    }
    this.state.isLocked = false;
  }

  getState(): VaultState {
    return { ...this.state };
  }

  isVaultLocked(): boolean {
    return this.state.isLocked;
  }

  getTotalDeposited(): bigint {
    return this.state.totalDeposited;
  }
}
