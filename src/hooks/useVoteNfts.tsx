import { useCurrentAccount, useSuiClientQuery } from '@mysten/dapp-kit';
import { useNetworkVariable } from '../config/networkConfig';

export const useVoteNfts = () => {
	const account = useCurrentAccount();
	const packageId = useNetworkVariable('PKG_ID');

	return useSuiClientQuery(
		'getOwnedObjects',
		{
			owner: account?.address ?? '',
			options: {
				showContent: true,
			},
			filter: {
				StructType: `${packageId}::proposal::VoteProofNFT`,
			},
		},
		{
			enabled: !!account,
		}
	);
};
