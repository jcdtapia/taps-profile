import { cn } from 'cn';
import React from 'react';

const Skeleton = ({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element => {
	return (
		<div
			data-slot='skeleton'
			className={cn('animate-pulse rounded-md bg-muted', className)}
			{...props}
		/>
	);
};

export { Skeleton };
