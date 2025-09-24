import { createNetworkConfig } from '@mysten/dapp-kit';
import { getFullnodeUrl } from '@mysten/sui/client';
import { MAINNET_ADMIN_CAP, MAINNET_DASHBOARD_ID, MAINNET_PKG_ID, TESTNET_ADMIN_CAP, TESTNET_DASHBOARD_ID, TESTNET_PKG_ID } from '../constants';

const { networkConfig, useNetworkVariable } = createNetworkConfig({
    devnet: {
        url: getFullnodeUrl('devnet'),
        variables: {
            DASHBOARD_ID: TESTNET_DASHBOARD_ID,
            ADMIN_CAP: TESTNET_ADMIN_CAP,
            PKG_ID: TESTNET_PKG_ID,
        }
    },
    testnet: {
        url: getFullnodeUrl('testnet'),
        variables: {
            DASHBOARD_ID: TESTNET_DASHBOARD_ID,
            ADMIN_CAP: TESTNET_ADMIN_CAP,
            PKG_ID: TESTNET_PKG_ID,
        }
    },
    mainnet: {
        url: getFullnodeUrl('mainnet'),
        variables: {
            DASHBOARD_ID: MAINNET_DASHBOARD_ID,
            ADMIN_CAP: MAINNET_ADMIN_CAP,
            PKG_ID: MAINNET_PKG_ID,
        }
    },
});

export { networkConfig, useNetworkVariable };