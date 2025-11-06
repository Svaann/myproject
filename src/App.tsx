import { createAppKit, useAppKit } from '@reown/appkit/react'
import { WagmiProvider, useAccount, useBalance } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { projectId, metadata, networks, wagmiAdapter } from './config'

const queryClient = new QueryClient()

// REAL AVALANCHE TOKEN CONTRACTS
const AVALANCHE_TOKENS = {
  JOE: {
    address: '0x6e84a6216eA6dACC71eE8E6b0a5B7322EEbC0fDd', // Trader Joe Token
    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/11396.png',
    symbol: 'JOE'
  },
  PNG: {
    address: '0x60781C2586D68229fde47564546784ab3fACA982', // Pangolin Token
    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/8422.png', 
    symbol: 'PNG'
  },
  QI: {
    address: '0x8729438EB15e2C8B576fCc6AeCdA6A148776C0F5', // Qi Dao Token
    image: 'https://s2.coinmarketcap.com/static/img/coins/64x64/10238.png',
    symbol: 'QI'
  }
}

createAppKit({
  adapters: [wagmiAdapter],
  projectId,
  networks,
  metadata,
  featuredWalletIds: [
    'f323633c1f67055a45aac84e321af6ffe46322da677ffdd32f9bc1e33bafe29c',
    'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96',
    '8a0ee50d1f22f6651afcae7eb4253e52a3310b90af5daef78a8c4929a9bb99d4',
    'trust',
    'coinbaseWallet',
  ],
  features: {
    enableWallets: true,
    email: false,
    socials: [],
    transactions: false // THIS REMOVES THE ACTIVITY SECTION!
  }
})

function ConnectButton() {
  const { open } = useAppKit()
  const { address, isConnected } = useAccount()
  const { data: tokenBalance } = useBalance({
    address: address,
    token: AVALANCHE_TOKENS.JOE.address,
    chainId: 43114,
  })

  return (
    <button
      onClick={() => open()}
      style={{
        width: '100%',
        backgroundColor: '#001BC1',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        padding: '15px',
        fontSize: '1rem',
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = '#0015a0';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = '#001BC1';
      }}
    >
      {isConnected && tokenBalance ? (
        <>
          <img 
            src={AVALANCHE_TOKENS.JOE.image} 
            alt="Token"
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%'
            }}
          />
          <span>{tokenBalance.formatted} {AVALANCHE_TOKENS.JOE.symbol}</span>
        </>
      ) : (
        'Connect Wallet'
      )}
    </button>
  )
}

export function App() {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <div style={{ 
          width: '100%',
          padding: '0px 0px',
          display: 'flex',
          backgroundColor: '#ffffff',
          boxSizing: 'border-box'
        }}>
          <div style={{ 
            width: '100%',
          }}>
            <ConnectButton />
          </div>
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App
