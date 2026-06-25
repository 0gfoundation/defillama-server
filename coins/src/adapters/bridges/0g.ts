import { Token } from "./index";

// Bridged assets on 0G (chainId 16661) that are not auto-priced.
// Maps the 0G token address to a canonical priced coin so TVL reflects them.
export default async function bridge(): Promise<Token[]> {
  return [
    {
      from: "0g:0x2b269f9deb4804c5a4bd97e4d951c775beaa0cc5",
      to: "coingecko:solana",
      symbol: "SOL",
      decimals: 9,
    },
    {
      from: "0g:0x76159c2b43ff6f630193e37ec68452169914c1bb",
      to: "coingecko:chainlink",
      symbol: "LINK",
      decimals: 18,
    },
  ];
}
