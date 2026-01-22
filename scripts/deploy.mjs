import hardhat from "hardhat";
const { ethers } = hardhat;
import * as dotenv from "dotenv";
dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  // Deploy SourceMessenger
  const Source = await ethers.getContractFactory("SourceMessenger");
  const source = await Source.deploy();
  await source.waitForDeployment();
  console.log("SourceMessenger:", await source.getAddress());

  // Deploy DestMessenger
  const Destination = await ethers.getContractFactory("DestMessenger");
  const destination = await Destination.deploy();
  await destination.waitForDeployment();
  console.log("DestinationMessenger:", await destination.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
