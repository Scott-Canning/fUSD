import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "dotenv/config";

const config: HardhatUserConfig = {
  networks: {
    fluent_testnet: {
      url: "https://rpc.testnet.fluent.xyz/",
      chainId: 20994,
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
  solidity: {
    version: "0.8.20",
  },
  // etherscan: {
  //   apiKey: {
  //     fluent_testnet: process.env.ETHERSCAN_API_KEY || "",
  //   },  
  //   customChains: [
  //     {
  //       network: "fluent_testnet",
  //       chainId: 20994,
  //       urls: {
  //         apiURL: "https://testnet.fluentscan.xyz/api",
  //         browserURL: "https://testnet.fluentscan.xyz", 
  //       },
  //     },
  //   ],
  // },
};

export default config;
