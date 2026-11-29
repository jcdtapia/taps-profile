import { container } from '@/components/sections/section';
import { Skeleton } from '@/components/ui/skeleton';
import React from 'react';

/**
 * Loading UI — shown instantly (as a Suspense fallback) while a route's
 * content streams in. Mirrors the hero layout using shadcn Skeletons.
 */
const Loading = (): React.JSX.Element => {
	return (
		<div
			role='status'
			aria-label='Loading'
			className={`${container} py-20 sm:py-28`}>
			<Skeleton className='h-7 w-52 rounded-full' />
			<Skeleton className='mt-6 h-12 w-3/4 max-w-md' />
			<Skeleton className='mt-4 h-6 w-56' />
			<div className='mt-8 space-y-3'>
				<Skeleton className='h-4 w-full max-w-2xl' />
				<Skeleton className='h-4 w-5/6 max-w-xl' />
			</div>
			<div className='mt-8 flex gap-3'>
				<Skeleton className='h-11 w-36 rounded-lg' />
				<Skeleton className='h-11 w-36 rounded-lg' />
			</div>
			<span className='sr-only'>Loading…</span>
		</div>
	);
};

export default Loading;
