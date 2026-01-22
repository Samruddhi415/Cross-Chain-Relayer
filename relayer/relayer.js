import { ethers } from "ethers";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const sourceRpc = process.env.SOURCE_RPC || "http://127.0.0.1:8545";
const destRpc = process.env.DEST_RPC || "http://127.0.0.1:8546";
const privateKey = process.env.PRIVATE_KEY;
const sourceAddress = process.env.SOURCE_CONTRACT;
const destAddress = process.env.DEST_CONTRACT;
const sourceChainId = process.env.SOURCE_CHAIN_ID || "1";
const processedFile = "./processed.json";

// Load processed nonces
let processed = {};
if (fs.existsSync(processedFile)) {
  processed = JSON.parse(fs.readFileSync(processedFile, "utf8"));
}

const sourceAbi = [
  "event MessageDispatched(uint256 nonce, uint32 destinationChainId, address destinationAddress, bytes message)"
];

const destAbi = [
  "function handleMessage(uint256 nonce, uint32 sourceChainId, address sourceAddress, bytes calldata message) external"
];

const sourceProvider = new ethers.JsonRpcProvider(sourceRpc);
const destProvider = new ethers.JsonRpcProvider(destRpc);
const wallet = new ethers.Wallet(privateKey, destProvider);

const sourceContract = new ethers.Contract(sourceAddress, sourceAbi, sourceProvider);
const destContract = new ethers.Contract(destAddress, destAbi, wallet);

console.log("Relayer started...");
console.log("Listening on source:", sourceAddress);
console.log("Relaying to destination:", destAddress);

sourceContract.on("MessageDispatched", async (nonce, destinationChainId, destinationAddress, message, event) => {
  const nonceStr = nonce.toString();
  
  if (processed[nonceStr]) {
    console.log(`Nonce ${nonceStr} already processed, skipping`);
    return;
  }

  console.log(`\n[NEW MESSAGE] Nonce: ${nonceStr}`);
  
  try {
    const messageText = ethers.toUtf8String(message);
    console.log("Message content:", messageText);
  } catch (e) {
    console.log("Message (raw bytes):", message);
  }

  console.log("Relaying to destination chain");

  try {
    const tx = await destContract.handleMessage(
      nonce,
      sourceChainId,
      sourceAddress,
      message
    );
    
    console.log("Transaction sent:", tx.hash);
    await tx.wait();
    console.log("Message relayed successfully");

    // Mark as processed
    processed[nonceStr] = true;
    fs.writeFileSync(processedFile, JSON.stringify(processed, null, 2));
    
  } catch (err) {
    console.error("Error relaying message:", err.message);
  }
});

// Handle errors
sourceProvider.on("error", (error) => {
  console.error("Source provider error:", error);
});

process.on("SIGINT", () => {
  console.log("\nShutting down relayer...");
  process.exit(0);
});
