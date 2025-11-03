import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { AppKitNetwork } from '@reown/appkit/networks'
import { createConfig, http } from 'wagmi'
import { avalanche } from 'viem/chains'

// Get projectId from https://dashboard.reown.com
export const projectId = import.meta.env.VITE_PROJECT_ID || "b56e18d47c72ab683b10814fe9495694"

if (!projectId) {
  throw new Error('Project ID is not defined')
}

export const metadata = {
  name: 'AppKit',
  description: 'AppKit Example',
  url: 'https://reown.com',
  icons: ['https://avatars.githubusercontent.com/u/179229932']
}

// Use the official Avalanche chain from viem
const avalancheNetwork: AppKitNetwork = {
  id: avalanche.id,
  name: avalanche.name,
  network: avalanche.network,
  rpcUrl: avalanche.rpcUrls.default.http[0],
  blockExplorerUrl: avalanche.blockExplorers?.default?.url || 'https://snowtrace.io',
  nativeCurrency: {
    decimals: 18,
    name: 'Avalanche',
    symbol: 'AVAX'
  }
}

export const networks = [avalancheNetwork] as [AppKitNetwork, ...AppKitNetwork[]]

// Create PROPER wagmi config with Avalanche as default
const wagmiConfig = createConfig({
  chains: [avalanche],
  transports: {
    [avalanche.id]: http(),
  },
  ssr: true
})

// Create WagmiAdapter with the proper config
export const wagmiAdapter = new WagmiAdapter({
  projectId,
  networks,
  wagmiConfig,
  // ADD WALLET CONFIGURATION HERE TOO
  featuredWalletIds: [
    'f323633c1f67055a45aac84e321af6ffe46322da677ffdd32f9bc1e33bafe29c', // Core Wallet
    'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96',          // MetaMask
    '8a0ee50d1f22f6651afcae7eb4253e52a3310b90af5daef78a8c4929a9bb99d4',           // Binance Wallet  
    'trust',             // Trust Wallet
    'coinbaseWallet',    // Coinbase Wallet
  ],
})

export const config = wagmiAdapter.wagmiConfig
