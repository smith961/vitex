import { useSuiClientQuery } from '@mysten/dapp-kit';
import { useNetworkVariable } from '../config/networkConfig';
import { getObjectFields } from '../utils';
import { ProposalItem } from '../components/proposal/ProposalItem';
import { useVoteNfts } from '../hooks/useVoteNfts';
import type { PaginatedObjectsResponse } from '@mysten/sui/client';

function checkIfVoted({
	proposalId,
	voteNfts,
}: {
	proposalId: string;
	voteNfts: VoteNft[];
}) {
	return voteNfts.some((nft) => nft.proposal_id === proposalId);
}

const ProposalView = () => {
	const DASHBOARD_ID = useNetworkVariable('DASHBOARD_ID');
	const { data: voteNftsRes, refetch: refetchVoteNfts } = useVoteNfts();
	const voteNfts = extractVoteNfts(voteNftsRes);

	const {
		data: dataResponse,
		isPending,
		error,
	} = useSuiClientQuery('getObject', {
		id: DASHBOARD_ID,
		options: {
			showContent: true,
			showType: true,
			showOwner: true,
		},
	});

	if (isPending) return <p className='text-gray-500 text-center'>Loading...</p>;
	if (error) return <p className='text-red-500'>Error: {error.message}</p>;

	if (!dataResponse.data)
		return <p className='text-gray-500 text-center'>No object found...</p>;

	const dashboard = getObjectFields<Dashboard>(dataResponse.data);
	const proposalIds = dashboard.proposal_ids;

	return (
		<>
			<h1 className='text-3xl font-bold mt-10 mb-6 text-white'>
				New Proposals{' '}
				<span className='text-gray-400'>({proposalIds.length})</span>
			</h1>
			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
				{proposalIds.map((proposalId) => (
					<ProposalItem
						key={proposalId}
						proposalId={proposalId}
						onVoteSuccess={refetchVoteNfts}
						hasVoted={checkIfVoted({ proposalId, voteNfts })}
					/>
				))}
			</div>
		</>
	);
};

function extractVoteNfts(nftsResponse: PaginatedObjectsResponse | undefined) {
	if (!nftsResponse || !nftsResponse.data) return [];

	return nftsResponse.data.map((nft) => getObjectFields<VoteNft>(nft.data));
}

export default ProposalView;
