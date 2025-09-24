import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SuiClientProvider, WalletProvider } from '@mysten/dapp-kit'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ToastProvider } from './contexts/ToastContext.tsx'
import { networkConfig } from './config/networkConfig.ts'

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <SuiClientProvider defaultNetwork='testnet' networks={networkConfig}>
        <WalletProvider autoConnect>
          <ToastProvider>
               <App />
          </ToastProvider>
        </WalletProvider>
      </SuiClientProvider>
      <ReactQueryDevtools  initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>,
   
)
            
