const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Cross-Chain Messaging", function () {
  let source, dest, owner;

  beforeEach(async function () {
    [owner] = await ethers.getSigners();
    
    const Source = await ethers.getContractFactory("SourceMessenger");
    source = await Source.deploy();
    await source.waitForDeployment();
    
    const Dest = await ethers.getContractFactory("DestMessenger");
    dest = await Dest.deploy();
    await dest.waitForDeployment();
  });

  it("should dispatch message with correct nonce", async function () {
    const message = ethers.toUtf8Bytes("Hello");
    
    await source.dispatchMessage(1, await dest.getAddress(), message);
    
    expect(Number(await source.nonce())).to.equal(1);
  });

  it("should handle message on destination", async function () {
    const message = ethers.toUtf8Bytes("Test");
    
    await dest.handleMessage(1, 1, await source.getAddress(), message);
    
    expect(await dest.processedNonces(1)).to.be.true;
    expect(await dest.messages(1)).to.equal(ethers.hexlify(message));
  });

  it("should prevent replay attacks", async function () {
    const message = ethers.toUtf8Bytes("Test");
    
    await dest.handleMessage(1, 1, await source.getAddress(), message);
    
    try {
      await dest.handleMessage(1, 1, await source.getAddress(), message);
      expect.fail("Should have reverted");
    } catch (error) {
      expect(error.message).to.include("Message already processed");
    }
  });

  it("should increment nonce for multiple messages", async function () {
    await source.dispatchMessage(1, await dest.getAddress(), ethers.toUtf8Bytes("Msg1"));
    await source.dispatchMessage(1, await dest.getAddress(), ethers.toUtf8Bytes("Msg2"));
    
    const nonce = await source.nonce();
    expect(Number(nonce)).to.equal(2);
  });
});