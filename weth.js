import { ethers } from "ethers";
import wethAbi from "./abis/wethAbi.js";
import { addressWETH } from "./constant/address.js";

export const createWETHContract = (signerOrProvider) => {
  const contract = new ethers.Contract(addressWETH, wethAbi , signerOrProvider);
  return contract;
}
