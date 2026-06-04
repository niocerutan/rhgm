# 🌅 onchainGM — Robinhood Chain

Say **Good Morning** on the [Robinhood Chain](https://robinhood.com/chain) testnet. Every GM is stored permanently on-chain.

## What's inside

```
RhGm/
├── contracts/          ← Smart contract (Hardhat + Solidity)
│   ├── contracts/GM.sol        ← The GM contract
│   └── scripts/deploy.js       ← Deployment script (signs with 12-word seed)
└── frontend/           ← React website (Vite + Wagmi + RainbowKit)
    └── src/
        ├── wagmi.ts            ← Robinhood chain config
        ├── constants.ts        ← Contract ABI & address
        └── components/         ← Header / SendGm / GmFeed / Stats
```

## Robinhood Chain Testnet details

| Field        | Value                                              |
|--------------|----------------------------------------------------|
| Chain ID     | `46630`                                            |
| RPC          | `https://rpc.testnet.chain.robinhood.com`          |
| Explorer     | `https://explorer.testnet.chain.robinhood.com`     |
| Gas token    | ETH                                                |
| Faucet       | `https://faucet.testnet.chain.robinhood.com`       |

## Deploy the contract (signs with a 12-word seed)

```bash
cd contracts
# put your 12-word seed in .env as:  SEED_PHRASE="word1 word2 ... word12"
npm run compile
npm run deploy:testnet
```

The deploy prints the contract address. Put it in `frontend/.env.local`:
```
VITE_GM_CONTRACT_ADDRESS=0x...
```

## Build & deploy the frontend

```bash
cd frontend
npm run build          # output in frontend/dist/
npx wrangler pages deploy dist --project-name <name>
```

Built on ☀️ Robinhood Chain · Chain ID 46630
