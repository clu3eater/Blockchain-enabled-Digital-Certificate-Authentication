import hre from "hardhat";

async function main() {
  // Connect to the network (use --network sepolia when running)
  const { ethers } = await hre.network.connect();

  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy CertificateNFT
  const contract = await ethers.deployContract("CertificateNFT");
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("CertificateNFT deployed to:", address);

  console.log("\n----------------------------------------------------");
  console.log("IMPORTANT: Update the .env files with the contract address:");
  console.log(`  server/.env  -->  CONTRACT_ADDRESS=${address}`);
  console.log(`  client/.env  -->  REACT_APP_CONTRACT_ADDRESS=${address}`);
  console.log("----------------------------------------------------");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
