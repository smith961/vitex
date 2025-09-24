import {
	ConnectButton,
	useCurrentWallet,
	useSignAndExecuteTransaction,
	useSuiClient,
	useSuiClientQuery,
} from '@mysten/dapp-kit';
import { getObjectFields, getParsedEvents } from '../../utils';
import { useNetworkVariable } from '../../config/networkConfig';
import { Transaction } from '@mysten/sui/transactions';
import { useToast } from '../../contexts/ToastContext';

const formatExpiration = (timestamp: number) => {
	// Handle both string and number timestamps
	const numericTimestamp =
		typeof timestamp === 'string' ? parseInt(timestamp) : timestamp;

	// Check if timestamp is valid
	if (!numericTimestamp || isNaN(numericTimestamp)) {
		return 'Invalid Date';
	}

	const date = new Date(numericTimestamp);

	// Check if date is valid
	if (isNaN(date.getTime())) {
		return 'Invalid Date';
	}

	const day = date.getDate();
	const month = date.toLocaleDateString('en-US', { month: 'long' });
	const year = date.getFullYear().toString();

	const getOrdinalSuffix = (day: number) => {
		if (day > 3 && day < 21) return 'th';
		switch (day % 10) {
			case 1:
				return 'st';
			case 2:
				return 'nd';
			case 3:
				return 'rd';
			default:
				return 'th';
		}
	};

	return `${day}${getOrdinalSuffix(day)} ${month} ${year}`;
};

const shortenAddress = (address: string) => {
	return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

const isProposalExpired = (expiration: number) => {
	const now = Date.now();
	return expiration < now;
};

export const ProposalItem = ({
	proposalId,
	hasVoted,
	onVoteSuccess,
}: {
	proposalId: string;
	hasVoted: boolean;
	onVoteSuccess: () => void;
}) => {
	const { isConnected } = useCurrentWallet();
	const packageId = useNetworkVariable('PKG_ID');
	const suiClient = useSuiClient();
	const { showToast } = useToast();
	const {
		mutate: signAndExecuteTransaction,
		isPending: isVoting,
		isSuccess: isVotingSuccess,
		reset,
	} = useSignAndExecuteTransaction();

	const {
		data: proposalData,
		isPending,
		refetch: refetchProposal,
		error,
	} = useSuiClientQuery('getObject', {
		id: proposalId,
		options: {
			showContent: true,
			showType: true,
			showOwner: true,
		},
	});

	if (isPending) return <p className='text-gray-500 text-center'>Loading...</p>;
	if (error) return <p className='text-red-500'>Error: {error.message}</p>;

	if (!proposalData.data)
		return <p className='text-gray-500 text-center'>No object found...</p>;

	const proposal = getObjectFields<Proposal>(proposalData.data);
	const expired = proposal?.expiration
		? isProposalExpired(Number(proposal.expiration))
		: false;
	const isDelisted = proposal.status.variant === 'Delisted';

	const votingDisabled =
		expired || hasVoted || isVoting || isVotingSuccess || isDelisted;

	const handleVote = ({ votedYes }: { votedYes: boolean }) => {
		if (votingDisabled) return;

		const tx = new Transaction();
		tx.moveCall({
			target: `${packageId}::proposal::vote`,
			arguments: [
				tx.object(proposal.id.id),
				tx.pure.bool(votedYes),
				tx.object('0x6'),
			],
		});

		showToast({
			message: 'Submitting Vote Transaction...',
			type: 'info',
			isLoading: true,
		});

		signAndExecuteTransaction(
			{
				transaction: tx,
			},
			{
				onError: () => {
					showToast({
						message: 'Transaction Failed!',
						type: 'error',
						dismissPrevious: true,
					});
				},
				onSuccess: async ({ digest }) => {
					const { events } = await suiClient.waitForTransaction({
						digest,
						options: {
							showEffects: true,
							showObjectChanges: true,
							showEvents: true,
						},
					});

					const newVoteEvent = getParsedEvents<NewVoteEvent>(events)[0];
					console.log(newVoteEvent);

					showToast({
						message:
							'Transaction Successful! ✅\nYou have voted ' +
							(votedYes ? 'YES' : 'NO') +
							' for this proposal.',
						type: 'success',
						dismissPrevious: true,
					});

					refetchProposal();
					reset();
					onVoteSuccess();
				},
			}
		);
	};

	return (
		<div
			className={`bg-gray-900 p-6 rounded-xl border ${
				isDelisted
					? 'border-orange-500 opacity-60'
					: expired
					? 'border-red-500 opacity-75'
					: 'border-gray-700  hover:bg-gray-800'
			} transition-all duration-200 shadow-lg flex flex-col h-full`}>
			<div className='flex-1'>
				<div className='mb-4'>
					<div className='flex items-center gap-3 mb-2'>
						<h2 className='text-xl font-bold text-white flex-1'>
							{proposal?.title}
						</h2>
						{/* Priority: Delisted > Expired > Voted */}
						{isDelisted ? (
							<span className='bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap'>
								🚫 DELISTED {hasVoted ? '& VOTED' : ''}
							</span>
						) : expired ? (
							<span className='bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap'>
								⏰ EXPIRED {hasVoted ? '& VOTED' : ''}
							</span>
						) : hasVoted ? (
							<span className='bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap'>
								🗳️ VOTED
							</span>
						) : null}
					</div>
					<p className='text-gray-300 text-sm leading-relaxed'>
						{proposal?.description}
					</p>
				</div>

				<div className='space-y-3'>
					<div className='flex items-center justify-between'>
						<span className='text-gray-400 text-sm'>Expires:</span>
						<span
							className={`text-sm font-medium ${
								expired ? 'text-red-400' : 'text-blue-400'
							}`}>
							{proposal?.expiration
								? formatExpiration(proposal.expiration)
								: 'N/A'}
						</span>
					</div>

					<div className='flex items-center justify-between'>
						<span className='text-gray-400 text-sm'>Creator:</span>
						<span className='text-green-400 text-sm font-mono'>
							{proposal?.creator ? shortenAddress(proposal.creator) : 'N/A'}
						</span>
					</div>

					<div className='flex items-center justify-between'>
						<span className='text-gray-400 text-sm'>Votes:</span>
						<div className='flex gap-4'>
							<span className='text-green-400 text-sm'>
								✅ {proposal?.voted_yes_count || 0}
							</span>
							<span className='text-red-400 text-sm'>
								❌ {proposal?.voted_no_count || 0}
							</span>
						</div>
					</div>

					<div className='flex items-center justify-between'>
						<span className='text-gray-400 text-sm'>Voters:</span>
						<span className='text-purple-400 text-sm font-medium'>
							{proposal?.voters?.fields?.size || 0} Voters
						</span>
					</div>
				</div>
			</div>

			{isConnected ? (
				<div className='flex gap-3 mt-6 pt-4 border-t border-gray-700'>
					<button
						onClick={() => handleVote({ votedYes: true })}
						disabled={votingDisabled}
						className={`flex-1 py-2 px-4 rounded-lg transition-colors duration-200 font-medium text-sm ${
							votingDisabled
								? 'bg-gray-600 text-gray-400 cursor-not-allowed'
								: 'bg-green-500 hover:bg-green-600 text-white cursor-pointer'
						}`}>
						👍 Vote Yes
					</button>
					<button
						onClick={() => handleVote({ votedYes: false })}
						disabled={votingDisabled}
						className={`flex-1 py-2 px-4 rounded-lg transition-colors duration-200 font-medium text-sm ${
							votingDisabled
								? 'bg-gray-600 text-gray-400 cursor-not-allowed'
								: 'bg-red-500 hover:bg-red-600 text-white cursor-pointer'
						}`}>
						👎 Vote No
					</button>
				</div>
			) : (
				<div className='flex gap-3 mt-6 pt-4 border-t border-gray-700'>
					<ConnectButton
						className='w-full cursor-pointer'
						connectText='Connect Wallet to Vote'
					/>
				</div>
			)}
		</div>
	);
};
