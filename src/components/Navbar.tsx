import { ConnectButton } from '@mysten/dapp-kit';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const routes = [
	{ path: '/', label: 'Home' },
	{ path: '/wallet', label: 'Wallet' },
];

const Navbar = () => {
	const location = useLocation();
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const isActive = (page: string) => location.pathname === page;

	return (
		<nav className='bg-gray-900 p-4 fixed top-0 left-0 right-0 z-50'>
			<div className='max-w-7xl mx-auto flex justify-between items-center'>
				{/* Logo/Title */}
				<h1 className='text-lg sm:text-xl font-bold text-white'>
					Simple Proposal App
				</h1>

				{/* Desktop Menu */}
				<div className='hidden md:flex gap-4 items-center '>
					{routes.map((route) => (
						<Link
							key={route.path}
							to={route.path}
							className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
								isActive(route.path)
									? 'bg-gray-700 text-white'
									: 'text-gray-300 hover:bg-gray-700 hover:text-white'
							}`}>
							{route.label}
						</Link>
					))}
					<ConnectButton />
				</div>

				{/* Mobile Menu Button */}
				<button
					onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
					className='md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white'>
					<span className='sr-only'>Open main menu</span>
					{!isMobileMenuOpen ? (
						<svg
							className='block h-6 w-6'
							xmlns='http://www.w3.org/2000/svg'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M4 6h16M4 12h16M4 18h16'
							/>
						</svg>
					) : (
						<svg
							className='block h-6 w-6'
							xmlns='http://www.w3.org/2000/svg'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M6 18L18 6M6 6l12 12'
							/>
						</svg>
					)}
				</button>
			</div>

			{/* Mobile Menu */}
			{isMobileMenuOpen && (
				<div className='md:hidden'>
					<div className='px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-700 mt-4'>
						{routes.map((route) => (
							<Link
								key={route.path}
								to={route.path}
								onClick={() => setIsMobileMenuOpen(false)}
								className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
									isActive(route.path)
										? 'bg-gray-700 text-white'
										: 'text-gray-300 hover:bg-gray-700 hover:text-white'
								}`}>
								{route.label}
							</Link>
						))}
						<div className='py-2 w-full'>
							<ConnectButton />
						</div>
					</div>
				</div>
			)}
		</nav>
	);
};

export default Navbar;
