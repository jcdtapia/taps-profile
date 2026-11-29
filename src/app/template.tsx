import React from 'react';

/**
 * Template — like a layout, but it remounts on every navigation.
 * Used here to wrap each route in <main> with a short fade-in.
 */
const Template = ({ children }: { children: React.ReactNode }): React.JSX.Element => {
	return (
		<main
			id='main'
			className='flex-1 animate-in duration-500 fade-in motion-reduce:animate-none'>
			{children}
		</main>
	);
};

export default Template;
