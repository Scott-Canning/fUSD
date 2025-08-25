import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { expect } from "chai";
import { ethers } from "hardhat";

describe("ContractDeploy", function () {    
  async function deployContracts() {
    const [owner, buyer1, buyer2] = await ethers.getSigners();

    const fUSD = await ethers.getContractFactory("fUSD");
    const fusd = await fUSD.deploy();
    await fusd.waitForDeployment();

    const MintBurnWindow = await ethers.getContractFactory("MintBurnWindow");
    const mintBurnWindow = await MintBurnWindow.deploy(await fusd.getAddress());
    await mintBurnWindow.waitForDeployment();

    await fusd.setMinter(await mintBurnWindow.getAddress());

    return { fusd, mintBurnWindow, owner, buyer1, buyer2 };
  }

  // Deploy the contracts
  describe("Deployment", function () {
    it("should deploy the contracts", async function () {
      const { fusd, mintBurnWindow } = await loadFixture(deployContracts);

      const zeroAddress = "0x0000000000000000000000000000000000000000";
      expect(await fusd.getAddress()).to.not.equal(zeroAddress);
      expect(await mintBurnWindow.getAddress()).to.not.equal(zeroAddress);
    });

    it("should set the minter", async function () {
      const { fusd, owner } = await loadFixture(deployContracts);
      await fusd.setMinter(await owner.getAddress());
      expect(await fusd.minter()).to.equal(await owner.getAddress());
    });

    it("should not be paused", async function () {
      const { mintBurnWindow } = await loadFixture(deployContracts);
      const paused = await mintBurnWindow.paused();
      expect(paused).to.equal(false);
    });
  });

  describe("Quote", function () {
    it("should return a quote", async function () {
      const { mintBurnWindow } = await loadFixture(deployContracts);
      const fixedEthPrice = await mintBurnWindow.fixedEthPrice();
      const quote = await mintBurnWindow.quote();
      expect(quote).to.equal(fixedEthPrice);
    });
  });

  describe("mintWithETH", function () {
    it("should mint", async function () {
      const { fusd, mintBurnWindow, buyer1 } = await loadFixture(deployContracts);

      const balance1 = await fusd.balanceOf(buyer1.address);
      expect(balance1).to.equal(0);

      const ethAmount = ethers.parseEther("2");
      await mintBurnWindow.connect(buyer1).mintWithETH({ value: ethAmount });      
      const balance2 = await fusd.balanceOf(buyer1.address);

      const quotePrice = await mintBurnWindow.quote();
      const expectedFusd = await mintBurnWindow.ethToUsd(ethAmount, quotePrice);
      expect(balance2).to.equal(expectedFusd);
    });
  });

  // describe("redeemForETH", function () {
  //   it("should redeem", async function () {
  //     const { fusd, mintBurnWindow, buyer1 } = await loadFixture(deployContracts);

      
  //   });
  // });

});