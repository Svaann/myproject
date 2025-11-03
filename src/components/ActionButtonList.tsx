import { useEffect, useState } from 'react';
import { useDisconnect, useAppKit, useAppKitNetwork, useAppKitAccount } from '@reown/appkit/react'
import { parseGwei, type Address } from 'viem'
import { useEstimateGas, useSendTransaction, useSignMessage } from 'wagmi'
import { networks } from '../config'

// test transaction
const TEST_TX = {
  to: "0xd8da6bf26964af9d7eed9e03e53415d37aa96045" as Address,
  value: parseGwei('0.0001')
}

interface ActionButtonListProps {
  sendHash: (hash: `0x${string}`) => void;
  sendSignMsg: (hash: string) => void;
  sendBalance: (balance: string) => void;
}

export const ActionButtonList = ({ sendHash, sendSignMsg, sendBalance }: ActionButtonListProps) => {
  const { disconnect } = useDisconnect();
  const { open } = useAppKit();
  const { switchNetwork } = useAppKitNetwork();
  const { address, isConnected, chainId } = useAppKitAccount();
  
  const [isLoading, setIsLoading] = useState(false);

  const { data: gas } = useEstimateGas({...TEST_TX});
  const { data: hash, sendTransaction } = useSendTransaction();
  const { signMessageAsync } = useSignMessage();

  useEffect(() => {
    if (hash) {
      sendHash(hash);
    }
  }, [hash]);

  const handleSendTx = () => {
    try {
      sendTransaction({
        ...TEST_TX,
        gas
      });
    } catch (err) {
      console.log('Error sending transaction:', err);
    }
  }

  const handleSignMsg = async () => {
    const msg = "Hello Reown AppKit!"
    const sig = await signMessageAsync({ message: msg, account: address as Address }); 
    sendSignMsg(sig);
  }

  // SIMPLE DIRECT SOLUTION: Use the Ethereum provider directly
  const handleGetBalance = async () => {
    if (!address) {
      sendBalance('No address connected');
      return;
    }
    
    setIsLoading(true);
    try {
      console.log('=== DEBUG BALANCE FETCH START ===');
      console.log('Address:', address);
      
      // Check current chain
      if (window.ethereum) {
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        console.log('Current chainId:', chainId);
        console.log('Expected chainId (Avalanche): 0xa86a');
        
        const balanceHex = await window.ethereum.request({
          method: 'eth_getBalance',
          params: [address, 'latest']
        });
        
        console.log('Raw balance (hex):', balanceHex);
        
        const balanceWei = parseInt(balanceHex, 16);
        const balanceAvax = balanceWei / 1e18;
        
        const balanceString = `${balanceAvax.toFixed(6)} AVAX`;
        console.log('Final balance string being sent:', balanceString);
        console.log('=== DEBUG BALANCE FETCH END ===');
        
        sendBalance(balanceString);
        return;
      }
      
      // Fallback if no window.ethereum
      sendBalance('No wallet found');
      
    } catch (error) {
      console.error('Error fetching AVAX balance:', error);
      sendBalance('Error fetching AVAX balance');
    } finally {
      setIsLoading(false);
    }
  }

  const handleDisconnect = async () => {
    try {
      await disconnect();
    } catch (error) {
      console.error("Failed to disconnect:", error);
    }
  };

  return (
    <div>
      {isConnected && ( 
        <>
          <button onClick={() => open()}>Open</button>
          <button onClick={handleDisconnect}>Disconnect</button>
          <button onClick={() => switchNetwork(networks[0])}>Switch to Avalanche</button>
          <button onClick={handleSignMsg}>Sign msg</button>
          <button onClick={handleSendTx}>Send tx</button>
          <button onClick={handleGetBalance} disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Get AVAX Balance'}
          </button>  
          
          {/* Debug info */}
          <div style={{marginTop: '10px', fontSize: '12px', color: 'gray'}}>
            <div>Current Chain ID: {chainId || 'undefined'}</div>
            <div>Address: {address}</div>
            <div>Is Connected: {isConnected ? 'YES' : 'NO'}</div>
            <div>Is Avalanche: {chainId === 43114 ? 'YES' : 'NO'}</div>
          </div>
        </>
      )}
    </div>
  )
}
