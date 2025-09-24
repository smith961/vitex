import { createContext, useContext, useState, type ReactNode } from 'react';
import { ToastContainer } from '../components/Toast';

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
	const [toasts, setToasts] = useState<Toast[]>([]);

	const showToast = ({
		message,
		type,
		duration,
		icon,
		isLoading,
		dismissPrevious,
	}: {
		message: string;
		type: ToastType;
		duration?: number;
		icon?: string;
		isLoading?: boolean;
		dismissPrevious?: boolean;
	}): string => {
		const id =
			Math.random().toString(36).substring(2) + Date.now().toString(36);
		const newToast: Toast = {
			id,
			message,
			type,
			duration: isLoading ? 0 : duration, // Loading toasts don't auto-dismiss
			icon,
			isLoading,
		};

		setToasts((prev) => {
			// If dismissPrevious is true, remove all previous toasts
			const filteredToasts = dismissPrevious ? [] : prev;
			return [...filteredToasts, newToast];
		});

		return id; // Return the ID so caller can reference this toast later
	};

	const removeToast = (id: string) => {
		setToasts((prev) => prev.filter((toast) => toast.id !== id));
	};

	return (
		<ToastContext.Provider value={{ toasts, showToast, removeToast }}>
			{children}
			<ToastContainer toasts={toasts} onRemove={removeToast} />
		</ToastContext.Provider>
	);
};

export const useToast = (): ToastContextType => {
	const context = useContext(ToastContext);
	if (context === undefined) {
		throw new Error('useToast must be used within a ToastProvider');
	}
	return context;
};
