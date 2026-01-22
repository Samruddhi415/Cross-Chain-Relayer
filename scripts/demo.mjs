import hardhat from "hardhat";
const { ethers } = hardhat;

async function main() {
  const sourceAddr = process.env.SOURCE_CONTRACT;
  const source = await ethers.getContractAt("SourceMessenger", sourceAddr);
  
  const destAddr = process.env.DEST_CONTRACT;
  const message = ethers.toUtf8Bytes("Hello from source chain!");
  
  console.log("Sending message...");
  const tx = await source.dispatchMessage(1, destAddr, message);
  await tx.wait();
  console.log("Message dispatched! Check relayer logs.");
}

main().catch(console.error);
