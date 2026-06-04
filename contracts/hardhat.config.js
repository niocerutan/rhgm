require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

// We sign deploys with a 12-word seed phrase (mnemonic) — NOT a raw private key.
// Put it in .env as: SEED_PHRASE="word1 word2 ... word12"
// The default below is Hardhat's well-known throwaway mnemonic (safe placeholder).
const SEED_PHRASE =
  process.env.SEED_PHRASE ||
  "test test test test test test test test test test test junk";

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: { enabled: true, runs: 200 },
    },
  },
  networks: {
    // Local test network (run with: npm run node)
    localhost: {
      url: "http://127.0.0.1:8545",
    },
    // Robinhood Chain Testnet — where we deploy for real testing
    robinhoodTestnet: {
      url: "https://rpc.testnet.chain.robinhood.com",
      chainId: 46630,
      // Derive the deployer account from the 12-word seed (first account, index 0)
      accounts: {
        mnemonic: SEED_PHRASE,
        path: "m/44'/60'/0'/0",
        initialIndex: 0,
        count: 1,
      },
    },
  },
  gasReporter: {
    enabled: process.env.REPORT_GAS !== undefined,
    currency: "USD",
  },
};
