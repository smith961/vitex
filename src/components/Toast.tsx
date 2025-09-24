import { useEffect } from 'react';

const TOAST_ICONS = {
	success: '✅',
	error: '❌',
	warning: '⚠️',
	info: 'ℹ️',
};

const TOAST_STYLES = {
	success: 'bg-green-500 border-green-400',
	error: 'bg-red-500 border-red-400',
	warning: 'bg-yellow-500 border-yellow-400',
	info: 'bg-blue-500 border-blue-400',
};

export const Toast = ({
	toast,
	onRemove,
}: {
	toast: Toast;
	onRemove: (id: string) => void;
}) => {
	useEffect(() => {
		// Don't auto-dismiss loading toasts
		if (toast.isLoading) return;

		const duration = toast.duration || 6000;
		const timer = setTimeout(() => {
			onRemove(toast.id);
		}, duration);

		return () => clearTimeout(timer);
	}, [toast.id, toast.duration, toast.isLoading, onRemove]);

	const handleClose = () => {
		onRemove(toast.id);
	};

	return (
		<div
			className={`
				${TOAST_STYLES[toast.type]} 
				text-white px-4 py-3 rounded-lg shadow-lg border-l-4
				flex items-center justify-between gap-3 min-w-80 max-w-md
				toast-enter
				transition-all hover:shadow-xl
			`}>
			<div className='flex items-center gap-2'>
				<span className='text-lg'>{toast.icon || TOAST_ICONS[toast.type]}</span>
				<span className='font-medium text-sm'>{toast.message}</span>
			</div>
			<button
				onClick={handleClose}
				className='text-white hover:text-gray-200 transition-colors ml-2'
				aria-label='Close notification'>
				✕
			</button>
		</div>
	);
};

export const ToastContainer = ({
	toasts,
	onRemove,
}: {
	toasts: Toast[];
	onRemove: (id: string) => void;
}) => {
	if (toasts.length === 0) return null;

	return (
		<div className='fixed top-4 right-4 z-50 flex flex-col gap-2'>
			{toasts.map((toast) => (
				<Toast key={toast.id} toast={toast} onRemove={onRemove} />
			))}
		</div>
	);
};
