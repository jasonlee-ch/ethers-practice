import { ethers } from "ethers";
import erc20Abi from "./abis/erc20Abi";
import { ERC20ByteCode } from "./constant/bytecode.js";

export const createERC20Contract = async (wallet) => {
  const factory = new ethers.ContractFactory(erc20Abi, ERC20ByteCode, wallet);

  const contract = await factory.deploy("Jason's Token", "JST");

  console.log(`合约地址: ${contract.target}`);

  await contract.waitForDeployment();

  // 方法二：
  // await contract.deployTransaction.wait()

  return contract;
}