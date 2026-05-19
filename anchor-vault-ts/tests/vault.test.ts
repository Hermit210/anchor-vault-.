import { describe, it, expect, beforeEach } from "vitest";
import { PublicKey, Keypair } from "@solana/web3.js";
import { Vault } from "../src/vault";

describe("Vault Program", () => {
  let vault: Vault;
  let owner: PublicKey;
  let tokenAccount: PublicKey;

  beforeEach(() => {
    owner = Keypair.generate().publicKey;
    tokenAccount = Keypair.generate().publicKey;
    vault = new Vault(owner, tokenAccount, 1);
  });

  describe("Initialize", () => {
    it("should initialize vault with correct state", () => {
      const state = vault.initialize();
      expect(state.owner).toEqual(owner);
      expect(state.tokenAccount).toEqual(tokenAccount);
      expect(state.isLocked).toBe(false);
      expect(state.totalDeposited).toBe(0n);
    });
  });

  describe("Deposit", () => {
    it("should deposit tokens successfully", () => {
      vault.initialize();
      vault.deposit(1000n);
      expect(vault.getTotalDeposited()).toBe(1000n);
    });

    it("should accumulate multiple deposits", () => {
      vault.initialize();
      vault.deposit(1000n);
      vault.deposit(500n);
      expect(vault.getTotalDeposited()).toBe(1500n);
    });

    it("should reject zero amount deposit", () => {
      vault.initialize();
      expect(() => vault.deposit(0n)).toThrow("Invalid amount");
    });

    it("should reject negative amount deposit", () => {
      vault.initialize();
      expect(() => vault.deposit(-100n)).toThrow("Invalid amount");
    });

    it("should reject deposit when vault is locked", () => {
      vault.initialize();
      vault.lock();
      expect(() => vault.deposit(1000n)).toThrow("Vault is locked");
    });
  });

  describe("Withdraw", () => {
    it("should withdraw tokens successfully", () => {
      vault.initialize();
      vault.deposit(1000n);
      vault.withdraw(500n);
      expect(vault.getTotalDeposited()).toBe(500n);
    });

    it("should reject zero amount withdraw", () => {
      vault.initialize();
      vault.deposit(1000n);
      expect(() => vault.withdraw(0n)).toThrow("Invalid amount");
    });

    it("should reject negative amount withdraw", () => {
      vault.initialize();
      vault.deposit(1000n);
      expect(() => vault.withdraw(-100n)).toThrow("Invalid amount");
    });

    it("should reject withdraw when insufficient funds", () => {
      vault.initialize();
      vault.deposit(500n);
      expect(() => vault.withdraw(1000n)).toThrow("Insufficient funds");
    });

    it("should reject withdraw when vault is locked", () => {
      vault.initialize();
      vault.deposit(1000n);
      vault.lock();
      expect(() => vault.withdraw(500n)).toThrow("Vault is locked");
    });
  });

  describe("Lock", () => {
    it("should lock vault successfully", () => {
      vault.initialize();
      vault.lock();
      expect(vault.isVaultLocked()).toBe(true);
    });

    it("should reject locking already locked vault", () => {
      vault.initialize();
      vault.lock();
      expect(() => vault.lock()).toThrow("Vault is already locked");
    });

    it("should prevent deposits when locked", () => {
      vault.initialize();
      vault.deposit(1000n);
      vault.lock();
      expect(() => vault.deposit(500n)).toThrow("Vault is locked");
    });

    it("should prevent withdrawals when locked", () => {
      vault.initialize();
      vault.deposit(1000n);
      vault.lock();
      expect(() => vault.withdraw(500n)).toThrow("Vault is locked");
    });
  });

  describe("Unlock", () => {
    it("should unlock vault successfully", () => {
      vault.initialize();
      vault.lock();
      vault.unlock();
      expect(vault.isVaultLocked()).toBe(false);
    });

    it("should reject unlocking already unlocked vault", () => {
      vault.initialize();
      expect(() => vault.unlock()).toThrow("Vault is not locked");
    });

    it("should allow deposits after unlock", () => {
      vault.initialize();
      vault.lock();
      vault.unlock();
      vault.deposit(1000n);
      expect(vault.getTotalDeposited()).toBe(1000n);
    });

    it("should allow withdrawals after unlock", () => {
      vault.initialize();
      vault.deposit(1000n);
      vault.lock();
      vault.unlock();
      vault.withdraw(500n);
      expect(vault.getTotalDeposited()).toBe(500n);
    });
  });

  describe("State Management", () => {
    it("should maintain correct state after multiple operations", () => {
      vault.initialize();
      vault.deposit(1000n);
      vault.deposit(500n);
      vault.withdraw(200n);
      expect(vault.getTotalDeposited()).toBe(1300n);
      expect(vault.isVaultLocked()).toBe(false);
    });

    it("should return independent state copy", () => {
      vault.initialize();
      vault.deposit(1000n);
      const state1 = vault.getState();
      vault.deposit(500n);
      const state2 = vault.getState();
      expect(state1.totalDeposited).toBe(1000n);
      expect(state2.totalDeposited).toBe(1500n);
    });
  });
});
