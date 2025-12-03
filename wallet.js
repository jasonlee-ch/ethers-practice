import { ethers } from "ethers";
export const createWalletByRandom = (provider) => {
  const wallet = ethers.Wallet.createRandom(provider);
  return wallet;
}  

export const createWalletByPrivateKey = (privateKey, provider) => {
  const wallet = new ethers.Wallet(privateKey, provider);
  return wallet;
}

export const createWalletByMnemonic = (mnemonic, provider) => {
  const wallet = ethers.Wallet.fromPhrase(mnemonic, provider);
  return wallet;
}