const fs = require("fs");
const readline = require("readline");
const ethers = require("ethers");
const bip39 = require("bip39");
const hdkey = require("ethereumjs-wallet").hdkey;

function generateWallet() {
    // Generate a random mnemonic phrase
    const mnemonic = bip39.generateMnemonic();
    
    // Generate seed from mnemonic
    const seed = bip39.mnemonicToSeedSync(mnemonic);
    
    // Derive Ethereum wallet from seed
    const hdWallet = hdkey.fromMasterSeed(seed);
    const wallet = hdWallet.derivePath("m/44'/60'/0'/0/0").getWallet();
    
    // Get private key and address
    const privateKey = wallet.getPrivateKeyString();
    const address = "0x" + wallet.getAddress().toString("hex");
    
    return {
        mnemonic,
        privateKey,
        address
    };
}

function generateMultipleWallets(count, fileName) {
    const wallets = [];
    for (let i = 0; i < count; i++) {
        wallets.push(generateWallet());
    }
    
    // Format the output
    const output = wallets.map((w, index) => `Wallet ${index + 1}:
Mnemonic: ${w.mnemonic}
Private Key: ${w.privateKey}
Address: ${w.address}
`).join("\n");
    
    // Write to file
    fs.writeFileSync(fileName, output, { encoding: "utf-8" });
    console.log(`Wallets saved to ${fileName}`);
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the number of wallets to generate: ", (walletCount) => {
    rl.question("Enter the filename to save wallets: ", (fileName) => {
        generateMultipleWallets(parseInt(walletCount), fileName);
        rl.close();
    });
});
