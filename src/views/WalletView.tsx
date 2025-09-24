import { WalletStatus } from '../components/wallet/Status';
// import { OwnedObjects } from '../components/wallet/OwnedObjects';

const WalletView = () => {
	return (
		<>
			<h1 className='text-4xl font-bold mb-8'>Your Wallet Info</h1>
			<div className='space-y-2'>
				<WalletStatus />
				{/* <OwnedObjects /> */}
			</div>
		</>
	);
};

export default WalletView;
