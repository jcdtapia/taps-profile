import SiteFooter from '@/components/layout/site-footer';
import SiteHeader from '@/components/layout/site-header';
import { TooltipProvider } from '@/components/ui/tooltip';
import { themeScript } from '@/lib/theme';
import { cn } from '@/lib/utils';
import type { Metadata } from 'next';
import { Figtree, Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import React from 'react';
import './globals.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'John Christian Tapia - Portfolio',
	description:
		"John Christian Tapia's personal portfolio website showcasing his work, skills, and projects.",
};

/**
 * Root layout — the persistent shell (header + footer) shared by every route
 * and every special file (template, error, loading, not-found, page).
 */
const RootLayout = ({ children }: LayoutProps<'/'>): React.JSX.Element => {
	return (
		<html
			lang='en'
			suppressHydrationWarning
			className={cn(
				'h-full',
				'antialiased',
				geistSans.variable,
				geistMono.variable,
				'font-sans',
				figtree.variable,
			)}>
			<head>
				<Script
					id='theme-init'
					strategy='beforeInteractive'
					dangerouslySetInnerHTML={{ __html: themeScript }}
				/>
			</head>
			<body className='flex min-h-full flex-col'>
				<a
					href='#main'
					target='_blank'
					rel='noopener noreferrer'
					className='fixed top-3 left-3 z-60 -translate-y-20 rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground focus:translate-y-0'>
					Skip to content
				</a>
				<TooltipProvider>
					<SiteHeader />
					{children}
					<SiteFooter />
				</TooltipProvider>
			</body>
		</html>
	);
};

export default RootLayout;
