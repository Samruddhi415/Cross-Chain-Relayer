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
git clone [<your-repo-url>](https://github.com/Samruddhi415/Cross-Chain-Relayer.git)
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

After running the demo script this is the output
```
Relayer started...
Listening on source: 0x5FbDB2315678afecb367f032d93F642f64180aa3
Relaying to destination: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512

[NEW MESSAGE] Nonce: 1
Message content: Hello from source chain!
Relaying to destination chain
Transaction sent: 0xa07739fbc86fd09c0d8fe49ca3f4cb8fe83318e701e6d3638c74edec663e345c
Message relayed successfully

[NEW MESSAGE] Nonce: 2
Message content: Hello from source chain!
Relaying to destination chain
Transaction sent: 0xa7210101f27e7d44d6ea4bb5fd3d670f919518676b5319137e243409e5c31d75
Message relayed successfully
```

After running the test this is the output
```
Cross-Chain Messaging
    ✔ should dispatch message with correct nonce
    ✔ should handle message on destination
    ✔ should prevent replay attacks
    ✔ should increment nonce for multiple messages


  4 passing (830ms)
```
