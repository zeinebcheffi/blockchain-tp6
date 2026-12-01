import { JsonRpcProvider } from "ethers";

// Connexion au nœud Hardhat local
const provider = new JsonRpcProvider("http://127.0.0.1:8545");

// Les comptes fournis par le nœud (alice = compte 0, bob = compte 1)
const alice = await provider.getSigner(0);
const bobAddr = await (await provider.getSigner(1)).getAddress();

// 1. Couper le minage automatique
await provider.send("evm_setAutomine", [false]);

// 2. Envoyer deux transactions : elles attendent
await alice.sendTransaction({ to: bobAddr, value: 1n });
await alice.sendTransaction({ to: bobAddr, value: 1n });

// 3. Miner un bloc à la demande
await provider.send("evm_mine", []);
const b = await provider.send("eth_getBlockByNumber", ["latest", false]);
console.log(b.transactions.length);  // 2