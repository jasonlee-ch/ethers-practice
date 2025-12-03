import { ethers } from "ethers";
import { PROVIDERS, createProvider } from './provider.js';
import { addressERC20 } from "./constant/address.js";
import erc20Abi from "./abis/erc20Abi.js";
import { addressMyWallet } from "./constant/address.js";


const sepoliaProvider = createProvider(PROVIDERS.INFURA_SEPOLIA_URL);
const sepoliaProviderWss = new ethers.WebSocketProvider(PROVIDERS.INFURA_SEPOLIA_WSS_URL)
const main = async () => {

  const contract = new ethers.Contract(addressERC20, erc20Abi , sepoliaProviderWss);

  // 过滤事件

  // 过滤仅我作为from的Transfer事件
  const filterFromMe = contract.filters.Transfer(addressMyWallet, null);

  // const filterFromMe = contract.filters.Transfer(addressMyWallet, null, null);

  // const filterFromMe = contract.filters.Transfer(addressMyWallet);

  // console.log("filterFromMe:", filterFromMe);

  // const topicFilter = await filterFromMe.getTopicFilter();

  // console.log("filterFromMe topics:", topicFilter);

  contract.on(filterFromMe, (from, to, value) => {
    console.log(`【Filters模式】On Transfer事件 - From: ${from}, To: ${to}, Value: ${ethers.getBigInt(value)}`);
  });

  // contract.on('Transfer', (from, to, value) => {
  //   console.log(`On Transfer事件 - From: ${from}, To: ${to}, Value: ${ethers.getBigInt(value)}`);
  // });

}
main()
