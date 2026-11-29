import { container } from '@/components/sections/section';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
	title: 'Page not found',
};

/**
 * Not-found UI — rendered for unknown URLs and whenever `notFound()` is called.
 * Lives inside the root layout, so it keeps the header, footer and theme.
 */
const NotFound = (): React.JSX.Element => {
	return (
		<section className={`${container} py-24 text-center sm:py-32`}>
			<p className='text-7xl font-semibold tracking-tight sm:text-8xl'>
				4<span className='text-focus'>0</span>4
			</p>
			<h1 className='mt-4 text-2xl font-semibold sm:text-3xl'>Page not found</h1>
			<p className='mx-auto mt-3 max-w-md text-muted-foreground'>
				The page you&apos;re looking for doesn&apos;t exist or has been moved.
			</p>
			<Link
				href='/'
				className={cn(buttonVariants({ size: 'xl' }), 'mt-8')}>
				<ArrowLeft data-icon='inline-start' />
				Back to home
			</Link>
		</section>
	);
};

export default NotFound;
