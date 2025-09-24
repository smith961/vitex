import { useCurrentAccount, useSuiClientQuery } from '@mysten/dapp-kit';
import { MIST_PER_SUI } from '@mysten/sui/utils';

export const WalletStatus = () => {
	const account = useCurrentAccount();
	const { data: balance } = useSuiClientQuery(
		'getBalance',
		{
			owner: account?.address ?? '',
		},
		{
			enabled: !!account,
		}
	);

	return (
		<div className='bg-gray-800 p-4 rounded-lg border border-gray-700 text-white'>
			<h2 className='text-lg font-bold mb-4'>Wallet Status</h2>
			{account ? (
				<div>
					<p className='flex items-center gap-2'>
						<span className='relative flex h-3 w-3'>
							<Pulse color='green' />
						</span>
						Wallet Connected
					</p>
					<p>Address: {account.address}</p>
					<p className='font-bold'>
						Balance:{' '}
						{(Number(balance?.totalBalance) / Number(MIST_PER_SUI)).toFixed(2)}{' '}
						SUI
					</p>
				</div>
			) : (
				<p className='flex items-center gap-2'>
					<span className='relative flex h-3 w-3'>
						<Pulse color='red' />
					</span>
					Wallet Disconnected
				</p>
			)}
		</div>
	);
};

const Pulse = ({ color }: { color: 'green' | 'red' | 'yellow' }) => {
	const colorMap = {
		green: {
			ping: 'bg-green-400',
			dot: 'bg-green-500',
		},
		red: {
			ping: 'bg-red-400',
			dot: 'bg-red-500',
		},
		yellow: {
			ping: 'bg-yellow-400',
			dot: 'bg-yellow-500',
		},
	};

	return (
		<span className='relative flex h-3 w-3'>
			<span
				className={`animate-ping absolute inline-flex h-full w-full rounded-full ${colorMap[color].ping} opacity-75`}></span>
			<span
				className={`relative inline-flex rounded-full h-3 w-3 ${colorMap[color].dot}`}></span>
		</span>
	);
};
