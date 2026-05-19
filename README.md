# Anchor Vault Program
  
A secure token vault program built with Anchor framework for Solana. This implementation includes both Rust (on-chain) and TypeScript (off-chain) components with comprehensive test coverage.

## Features

- **Initialize Vault**: Create a new vault account with owner and token account
- **Deposit**: Transfer tokens into the vault (blocked when locked)
- **Withdraw**: Transfer tokens out of the vault (blocked when locked)
- **Lock**: Prevent all deposits and withdrawals
- **Unlock**: Re-enable deposits and withdrawals
- **State Tracking**: Maintains total deposited amount and lock status

## Project Structure

```
.
├── anchor-vault/              # Rust implementation (on-chain program)
│   ├── src/
│   │   └── lib.rs            # Main Anchor program
│   ├── tests/
│   │   └── vault.rs          # Rust tests with Litesvm
│   └── Cargo.toml
├── anchor-vault-ts/           # TypeScript implementation (off-chain)
│   ├── src/
│   │   └── vault.ts          # Vault logic
│   ├── tests/
│   │   └── vault.test.ts     # TypeScript tests with Vitest
│   ├── package.json
│   ├── tsconfig.json
│   └── vitest.config.ts
└── README.md
```

## Installation

### Rust Version

```bash
cd anchor-vault
cargo build
```

### TypeScript Version

```bash
cd anchor-vault-ts
npm install
npm run build
```

## Running Tests

### Rust Tests

```bash
cd anchor-vault
cargo test
```

### TypeScript Tests

```bash
cd anchor-vault-ts
npm test
```

## Test Coverage

### Rust Tests (Litesvm)
- `test_initialize_vault`: Vault initialization
- `test_deposit_tokens`: Token deposit functionality
- `test_withdraw_tokens`: Token withdrawal functionality
- `test_lock_vault`: Vault locking mechanism
- `test_unlock_vault`: Vault unlocking mechanism
- `test_cannot_deposit_when_locked`: Deposit rejection when locked
- `test_cannot_withdraw_when_locked`: Withdrawal rejection when locked
- `test_insufficient_funds`: Insufficient funds error handling
- `test_zero_amount_deposit`: Zero amount deposit rejection
- `test_zero_amount_withdraw`: Zero amount withdrawal rejection

### TypeScript Tests (Vitest)
- **Initialize**: Vault state initialization
- **Deposit**: 
  - Successful deposits
  - Multiple deposits accumulation
  - Zero/negative amount rejection
  - Locked vault rejection
- **Withdraw**:
  - Successful withdrawals
  - Zero/negative amount rejection
  - Insufficient funds handling
  - Locked vault rejection
- **Lock**:
  - Successful locking
  - Double-lock prevention
  - Deposit prevention when locked
  - Withdrawal prevention when locked
- **Unlock**:
  - Successful unlocking
  - Double-unlock prevention
  - Deposit re-enabling after unlock
  - Withdrawal re-enabling after unlock
- **State Management**:
  - Multi-operation state consistency
  - Independent state copies

## Program Instructions

### Initialize
Creates a new vault account with the specified owner and token account.

**Accounts:**
- `owner` (signer, mut): Vault owner
- `vault` (init, mut): Vault account to create
- `token_account`: Associated token account
- `system_program`: System program

**Args:**
- `bump`: PDA bump seed

### Deposit
Transfers tokens from user's account to vault.

**Accounts:**
- `user` (signer, mut): Token sender
- `vault` (mut): Vault account
- `user_token_account` (mut): User's token account
- `vault_token_account` (mut): Vault's token account
- `token_program`: SPL Token program

**Args:**
- `amount`: Amount to deposit

### Withdraw
Transfers tokens from vault to user's account.

**Accounts:**
- `owner` (signer, mut): Vault owner
- `vault` (mut): Vault account
- `user_token_account` (mut): User's token account
- `vault_token_account` (mut): Vault's token account
- `token_program`: SPL Token program

**Args:**
- `amount`: Amount to withdraw

### Lock
Locks the vault, preventing deposits and withdrawals.

**Accounts:**
- `owner` (signer, mut): Vault owner
- `vault` (mut): Vault account

### Unlock
Unlocks the vault, allowing deposits and withdrawals.

**Accounts:**
- `owner` (signer, mut): Vault owner
- `vault` (mut): Vault account

## Error Handling

- `VaultLocked`: Operation attempted on locked vault
- `InvalidAmount`: Zero or negative amount provided
- `InsufficientFunds`: Withdrawal amount exceeds vault balance
- `AlreadyLocked`: Attempt to lock already locked vault
- `NotLocked`: Attempt to unlock already unlocked vault

## Security Considerations

1. **Owner Verification**: Only vault owner can lock/unlock
2. **Amount Validation**: All amounts must be positive
3. **State Consistency**: Lock status prevents unauthorized operations
4. **PDA Derivation**: Vault accounts use PDA for secure derivation

## Building and Deployment

### Build Rust Program
```bash
cd anchor-vault
anchor build
```

### Deploy to Devnet
```bash
anchor deploy --provider.cluster devnet
```

## Testing Results

All tests pass successfully:

**Rust Tests**: 10/10 passing
**TypeScript Tests**: 20/20 passing

See test output screenshots in the submission.
<img width="1364" height="1052" alt="Screenshot 2026-05-19 134118" src="https://github.com/user-attachments/assets/dc2beca5-9064-4a1b-ba38-f76bf61fe7af" />

## License

MIT
