import { ethers } from "ethers";
import { PROVIDERS, createProvider } from './provider.js';
// import eventAbi from "./abis/eventAbi.js";
import { createWalletByMnemonic, createWalletByPrivateKey, createWalletByRandom } from "./wallet.js";
// import { createWETHContract } from "./weth.js";
// import { createERC20Contract } from "./create-contract.js";
import { addressERC20, addressMyWallet, addressRandomWallet } from "./constant/address.js";
import erc20Abi from "./abis/erc20Abi.js";
// import { filterEventsByContract } from "./event-filter.js";

// const EthMainnetProvider = createProvider(PROVIDERS.ETHERSCAN_MAINNET_URL);

// const EVENT_CONTRACT_ADDRESS = "0x9e4Db23AB3560BfB107b3B2E10FDfb339e680771";

const sepoliaProvider = createProvider(PROVIDERS.INFURA_SEPOLIA_URL);
const sepoliaProviderWss = new ethers.WebSocketProvider(PROVIDERS.INFURA_SEPOLIA_WSS_URL)
const main = async () => {
  // const balance = await EthMainnetProvider.getBalance(`vitalik.eth`);

  // const balanceSepolia = await sepoliaProvider.getBalance(`0x3af6f73f8efc3a962441fe50dc465a46006f9b33`);
  // console.log(`ETH Balance of vitalik: ${ethers.formatEther(balance)} ETH`);

  // const network = await sepoliaProvider.getNetwork();
  // console.log(`Connected to ${JSON.stringify(network.toJSON())}`);


  // console.log(`ETH Balance on Sepolia: ${ethers.formatEther(balanceSepolia)} ETH`);

  // console.log("\n5. 查询当前建议的gas设置")
  // const feeData = await sepoliaProvider.getFeeData();
  // console.log(`建议最大优先费： ${ethers.formatUnits(feeData.maxPriorityFeePerGas, "gwei")} gwei`);
  // console.log(`建议最大费用： ${ethers.formatUnits(feeData.maxFeePerGas, "gwei")} gwei`);
  // console.log(`gas固定价格： ${ethers.formatUnits(feeData.gasPrice, "gwei")} gwei`);

  // console.log("\n6. 查询区块信息")
  // const block = await sepoliaProvider.getBlock(0);
  // console.log(block);

  // const byteCode = await sepoliaProvider.getCode("0x3af6f73f8efc3a962441fe50dc465a46006f9b33");
  // console.log("\n7. 查询合约字节码");
  // console.log(byteCode);


  // const eventContract = new ethers.Contract(EVENT_CONTRACT_ADDRESS, eventAbi, sepoliaProvider);

  // const account = await eventContract._balances('0x3af6f73f8efc3a962441fe50dc465a46006f9b33');

  // console.log(`账户余额: ${account}`);


  const privateKeyRandom = "0x863c76c320dbe382436bb847d2f900b2a303381a83d0b295f4f410c94dc8b657";

  const wallet1 = createWalletByPrivateKey(privateKeyRandom, sepoliaProvider);

  // console.log(`私钥创建的钱包地址: ${wallet2.address}`);
  // console.log(`助记词创建的钱包地址: ${wallet3.address}`);

  // const tx = {
  //   value: ethers.parseEther("0.01"),
  //   to: wallet2.address,
  // }

  // const receipt = await wallet1.sendTransaction(tx);

  // console.log(`交易已发送，交易哈希: ${receipt.hash}`);

  // console.log(`钱包1的ETH余额: ${ethers.formatEther(await sepoliaProvider.getBalance(wallet1))} ETH`);

  // console.log(`钱包2的ETH余额: ${ethers.formatEther(await sepoliaProvider.getBalance(wallet2))} ETH`);
    
  // const wethContract = createWETHContract(wallet1);

  // wethContract.balanceOf(wallet1.address).then((balance) => {
  //   console.log(`钱包1的WETH余额: ${ethers.formatEther(balance)} WETH`);
  // });

  // wethContract.deposit({ value: ethers.parseEther("0.02") }).then((tx) => {
  //   console.log(`WETH存入交易已发送，交易哈希: ${tx.hash}`);
  //   return tx.wait();
  // }).then(async (receipt) => {
  //   console.log(`WETH存入交易已确认，区块号: ${receipt.blockNumber}`);
  //   const wethBalance = await wethContract.balanceOf(wallet1.address);
  //   console.log(`钱包1的WETH余额: ${ethers.formatEther(wethBalance)} WETH`);
  // });

  // 创建并部署ERC20合约
  // const erc20Contract = await createERC20Contract(wallet1);
  // console.log("合约已上链")
  // console.log(`部署合约的交易详情: ${erc20Contract.deployTransaction}`)

  // console.log("\n2. 调用mint()函数，给自己地址mint 10,000代币")
  // console.log(`合约名称: ${await erc20Contract.name()}`)
  // console.log(`合约代号: ${await erc20Contract.symbol()}`)
  // let tx = await erc20Contract.mint("10000")
  // console.log("等待交易上链")
  // await tx.wait()
  // console.log(`mint后地址中代币余额: ${await erc20Contract.balanceOf(wallet1)}`)
  // console.log(`代币总供给: ${await erc20Contract.totalSupply()}`)

  // erc20Contract.on("Transfer", (from, to, value, event) => {
  // console.log(`ERC20合约已部署，合约地址: ${erc20Contract.address}`);

  // 1. 合约事件检索
  const contract = new ethers.Contract(addressERC20, erc20Abi , sepoliaProviderWss);

  // const filteredEvents = await filterEventsByContract(contract, sepoliaProvider, "Transfer", 40);

  // filteredEvents.forEach((event) => {
  //   console.log(`Transfer事件 - From: ${event.args.from}, To: ${event.args.to}, Value: ${ethers.getBigInt(event.args.value)}`);
  // });

  // 过滤事件

  // 过滤仅我作为from的Transfer事件
  // const filterFromMe = contract.filters.Transfer(addressMyWallet, null);

  // console.log("filterFromMe:", filterFromMe);

  // const topicFilter = await filterFromMe.getTopicFilter();

  // console.log("filterFromMe topics:", topicFilter);

  // contract.on(filterFromMe, (from, to, value) => {
  //   console.log(`【Filters模式】On Transfer事件 - From: ${from}, To: ${to}, Value: ${ethers.getBigInt(value)}`);
  // });

  // contract.on('Transfer', (from, to, value) => {
  //   console.log(`Once Transfer事件 - From: ${from}, To: ${to}, Value: ${ethers.getBigInt(value)}`);
  // });

  const oneGwei = ethers.getBigInt("1000000000"); // 从十进制字符串生成
  console.log(oneGwei)
  console.log(ethers.getBigInt("0x3b9aca00")) // 从hex字符串生成
  console.log(ethers.getBigInt(1000000000)) // 从数字生成

  console.log(ethers.parseUnits("1.0", "ether"))
  
}
main()
