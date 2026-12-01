import { parseUnits, formatEther, formatUnits } from "ethers";

const gaz = 21000n;

const base = parseUnits("3", "gwei");
const priorite = parseUnits("0.5", "gwei");


const frais = gaz * (base + priorite);

console.log("Frais en wei :", frais);
console.log("Frais en gwei:", formatUnits(frais, "gwei"));
console.log("Frais en ETH :", formatEther(frais));