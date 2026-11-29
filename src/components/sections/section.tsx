import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
import React from 'react';

/** Shared page width + padding for every section. */
export const container = 'mx-auto max-w-4xl px-5 sm:px-8';

/**
 * Section wrapper.
 * - tone="default"   → 60% base (background)
 * - tone="secondary" → 30% secondary band (shadcn `secondary` token)
 */
const Section = ({
	id,
	title,
	tone = 'default',
	className,
	children,
}: {
	id: string;
	title: string;
	tone?: 'default' | 'secondary';
	className?: string;
	children: ReactNode;
}): React.JSX.Element => {
	return (
		<section
			id={id}
			className={cn(
				'py-16 sm:py-20',
				tone === 'secondary' && 'bg-secondary text-secondary-foreground',
				className,
			)}>
			<div className={container}>
				<h2 className='mb-8 flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl'>
					<span
						aria-hidden
						className='h-6 w-1 rounded-full bg-primary'
					/>
					{title}
				</h2>
				{children}
			</div>
		</section>
	);
};

export default Section;
