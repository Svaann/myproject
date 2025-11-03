import { createAppKit } from '@reown/appkit/react'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { projectId, metadata, networks, wagmiAdapter } from './config'
import "./App.css"

const queryClient = new QueryClient()

createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks,
  metadata,
  themeMode: 'dark' as const,
  themeVariables: {
    '--w3m-accent': '#000000',
  },
  defaultChain: networks[0],
  featuredWalletIds: [
    'f323633c1f67055a45aac84e321af6ffe46322da677ffdd32f9bc1e33bafe29c',
    'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96',
    '8a0ee50d1f22f6651afcae7eb4253e52a3310b90af5daef78a8c4929a9bb99d4',
    'trust',
    'coinbaseWallet',
  ],
  features: {
    enableWallets: false,
    email: false,
    socials: []
  }
})

export function App() {
  return (
    <div className="pages">
      <WagmiProvider config={wagmiAdapter.wagmiConfig}>
        <QueryClientProvider client={queryClient}>
          <appkit-button />
        </QueryClientProvider>
      </WagmiProvider>
    </div>
  )
}

export default App
