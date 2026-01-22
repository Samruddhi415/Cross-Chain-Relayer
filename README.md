# Cross-Blockchain Relayer 

A simple educational implementation of a cross-chain message passing system. This project demonstrates how messages move from a Source Chain to a Destination Chain via an off-chain Relayer.

## Architecture ##

SourceMessenger (Solidity): Dispatches messages and increments a unique nonce.

DestinationMessenger (Solidity): Receives messages, stores them, and prevents replay attacks using the nonce.

Relayer (Node.js): An off-chain service that listens for events on the Source and executes transactions on the Destination.

## Getting Started ##

### 1. Prerequisites ###

Node.js (v18+)  
NPM or Yarn  
Two local RPC nodes (or two terminal windows running Hardhat nodes)

### 2. Installation ###

```Bash
git clone <your-repo-url>
cd cross-chain-relayer
npm install
```

### 3. Environment Setup ###

Create a .env file in the root directory:

```Code snippet
PRIVATE_KEY=your_wallet_private_key
SOURCE_RPC=http://127.0.0.1:8545
DEST_RPC=http://127.0.0.1:8546
SOURCE_CONTRACT=0x...
DEST_CONTRACT=0x...
```

### 4. Deployment & Execution ###

Step 1: Start Local Nodes

Open two terminals to simulate two different chains:
```
#Terminal A:
npx hardhat node --port 8545

#Terminal B:
npx hardhat node --port 8546
```

Step 2: Deploy Contracts

Deploy the contracts to their respective chains:

```Bash
#Deploy to Source
npx hardhat run scripts/deploy.mjs --network source
```
```
#Deploy to Destination
npx hardhat run scripts/deploy.mjs --network destination
```
Note: Update your .env with the deployed addresses.

Step 3: Run the Relayer

```Bash
node relayer/relayer.js
```
Step 4: Send a Test Message

In a new terminal, trigger a cross-chain message:

```Bash
npx hardhat run scripts/demo.mjs --network source
```
### 5. Testing ###

Run the comprehensive test suite to verify replay protection and nonce management:

```Bash
npx hardhat test
```

# Output
