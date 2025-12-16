const ethers = require('ethers');
require('dotenv').config();

ROOT_CONTRACT_ADDRESS = "0x71828844593C9C0525b6A0F99eFd0ec5771C52b8";
SEPOLIA_URL = process.env.SEPOLIA_URL;
PRIVATE_KEY = process.env.PRIVATE_KEY;

async function main() {
    const provider = new ethers.JsonRpcProvider(SEPOLIA_URL);
    let wallet = new ethers.Wallet(PRIVATE_KEY, provider);

    console.log("Wallet address:", wallet.address);

    let artifacts = await hre.artifacts.readArtifact("Middleman");
    //create new instance of middleman from abi
    let factory = new ethers.ContractFactory(artifacts.abi, artifacts.bytecode, wallet);

    //deploy the middleman contract
    let middleman = await factory.deploy();
    console.log("middleman contract address: ", await middleman.getAddress());
    await middleman.waitForDeployment();

    //use middleman
    //need to await since middleman.emit_winner returns a promise unless we await (instead of a transaction object)
    const tx = await middleman.emit_winner(ROOT_CONTRACT_ADDRESS);
    console.log("Transaction hash:", tx.hash);
    await tx.wait() //wait for transaction to complete
    console.log("winner was emitted")

    //the emitted winner should be msg.sender, which is the middleman contract's address
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
});