import About from '@/components/sections/about';
import Contact from '@/components/sections/contact';
import Experience from '@/components/sections/experience';
import Hero from '@/components/sections/hero';
import Stack from '@/components/sections/stack';
import Work from '@/components/sections/work';
import React from 'react';

/** Home route ("/"): the one-page portfolio. */
const HomePage = (): React.JSX.Element => {
	return (
		<>
			<Hero />
			<About />
			<Work />
			<Experience />
			<Stack />
			<Contact />
		</>
	);
};

export default HomePage;
