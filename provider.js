import { ethers } from 'ethers';

export const PROVIDERS = {
  INFURA_MAINNET: 'https://mainnet.infura.io/v3/16457502d5b9407baff1426b39add482',
  INFURA_SEPOLIA_URL: "https://sepolia.infura.io/v3/16457502d5b9407baff1426b39add482",
  INFURA_SEPOLIA_WSS_URL: "wss://sepolia.infura.io/ws/v3/16457502d5b9407baff1426b39add482",
};

// 可选：导出工厂函数方便创建
export const createProvider = (chainUrl) => {
  return new ethers.JsonRpcProvider(chainUrl);
};