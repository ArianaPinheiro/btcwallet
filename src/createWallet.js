// importando as dependências
const bip32 = require('bip32')
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

// definir a rede
const network = bitcoin.networks.testnet

// derivação de carteiras HD
const path = "m/49'/1'/0'/0"

// criando o mnemonic
const mnemonic = bip39.generateMnemonic()
const seed = bip39.mnemonicToSeedSync(mnemonic)

// criando a raiz da carteira HD
const root = bip32.fromSeed(seed, network)

// criando conta e chaves
const account = root.derivePath(path)
const node = account.derive(0).derive(0)

// criando endereço BTC
const btcAddress = bitcoin.payments.p2pkh({
  pubkey: node.publicKey,
  network: network,
}).address

console.log("Carteira gerada")
console.log("Endereço:", btcAddress)
console.log("Chave privada:", node.toWIF())
console.log("Seed:", mnemonic)
