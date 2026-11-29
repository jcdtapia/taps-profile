import { buttonVariants } from '@/components/ui/button';
import { profile } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { Mail } from 'lucide-react';
import React from 'react';
import { container } from './section';

const Contact = (): React.JSX.Element => {
	return (
		<section
			id='contact'
			className='bg-secondary py-16 text-secondary-foreground sm:py-20'>
			<div className={cn(container, 'text-center')}>
				<h2 className='text-2xl font-semibold tracking-tight sm:text-3xl'>
					Let&apos;s work together
				</h2>
				<p className='mx-auto mt-3 max-w-md text-base text-secondary-foreground/70'>
					Have a project or role in mind? My inbox is always open.
				</p>
				<a
					href={`mailto:${profile.email}`}
					target='_blank'
					rel='noopener noreferrer'
					className={cn(
						buttonVariants({ size: 'xl' }),
						'mt-8 h-auto min-h-11 max-w-full whitespace-normal break-all',
					)}>
					<Mail data-icon='inline-start' />
					{profile.email}
				</a>
			</div>
		</section>
	);
};

export default Contact;
