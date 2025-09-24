import { useCurrentAccount, useSuiClientQuery } from '@mysten/dapp-kit';

export const OwnedObjects = () => {
	const account = useCurrentAccount();
	const {
		data: ownedObjects,
		isPending,
		error,
	} = useSuiClientQuery(
		'getOwnedObjects',
		{
			owner: account?.address ?? '',
			options: {
				showType: true,
				showContent: true,
				showOwner: true,
			},
		},
		{
			enabled: !!account,
		}
	);

	if (!account) return null;

	if (error) return <p className='text-red-500'>Error: {error.message}</p>;

	if (isPending || !ownedObjects)
		return <p className='text-gray-500 text-center'>Loading...</p>;

	return (
		<div className='bg-gray-800 p-4 rounded-lg border border-gray-700'>
			{ownedObjects.data.length === 0 ? (
				<p className='text-gray-500 text-center'>No owned objects found</p>
			) : (
				<div>
					<h2 className='text-lg font-bold mb-4'>Owned Objects</h2>
					<ul className='space-y-4'>
						{ownedObjects.data.map((object) => (
							<li
								className='border border-gray-700 p-2 rounded-lg overflow-hidden'
								key={object.data?.objectId}>
								<span className='font-bold'>Object ID: </span>
								{object.data?.objectId} <br />
								<span className='font-bold'>Type: </span>
								{object.data?.type}
							</li>
						))}
					</ul>
				</div>
			)}
		</div>
	);
};
