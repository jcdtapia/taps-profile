'use client';

import { Button, buttonVariants } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { navLinks, profile } from '@/data/portfolio';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { cn } from '@/lib/utils';
import { Mail, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import ThemeToggle from './theme-toggle';

const SiteHeader = (): React.JSX.Element => {
	const [open, setOpen] = useState(false);

	const pathName: string = usePathname();

	const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
		if (pathName === '/') {
			e.preventDefault();
			window.scrollTo({ top: 0 });
			if (window.location.hash) window.history.replaceState(null, '', '/');
		}
	};

	const sectionIds: string[] = ['top', ...navLinks.map((navLink) => navLink.id)];
	useScrollSpy({ sectionIds });

	return (
		<header className='sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur'>
			<div className='mx-auto flex h-16 max-w-4xl items-center justify-between px-5 sm:px-8'>
				<Link
					href='/'
					onClick={handleClick}
					className='text-base font-semibold'>
					{profile.name}
					<span className='text-focus'></span>
				</Link>

				<div className='flex items-center gap-1'>
					<nav
						aria-label='Primary'
						className='hidden md:block'>
						<ul className='flex items-center gap-0.5 pr-2'>
							{navLinks.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className={cn(
											buttonVariants({ variant: 'ghost', size: 'lg' }),
											'text-sm text-foreground/70 hover:text-foreground',
										)}>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<ThemeToggle />

					{/* Mobile menu */}
					<Sheet
						open={open}
						onOpenChange={setOpen}>
						<SheetTrigger
							render={
								<Button
									variant='outline'
									size='icon-xl'
									className='ml-1 md:hidden'
									aria-label='Open menu'
								/>
							}>
							<Menu />
						</SheetTrigger>
						<SheetContent
							side='right'
							className='w-72'>
							<SheetHeader>
								<SheetTitle className='text-base'>{profile.name}</SheetTitle>
								<SheetDescription>{profile.role}</SheetDescription>
							</SheetHeader>
							<Separator />
							<nav
								aria-label='Mobile'
								className='p-3'>
								<ul className='space-y-1'>
									{navLinks.map((link) => (
										<li key={link.href}>
											<Link
												href={link.href}
												onClick={() => setOpen(false)}
												className={cn(
													buttonVariants({ variant: 'ghost', size: 'xl' }),
													'w-full justify-start text-base',
												)}>
												{link.label}
											</Link>
										</li>
									))}
								</ul>
							</nav>
							<div className='mt-auto p-6'>
								<a
									href={`mailto:${profile.email}`}
									target='_blank'
									rel='noopener noreferrer'
									className={cn(buttonVariants({ size: 'xl' }), 'w-full')}>
									<Mail />
									Email me
								</a>
							</div>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</header>
	);
};

export default SiteHeader;
