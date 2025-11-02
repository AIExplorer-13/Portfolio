import React, { useState, useEffect } from 'react'

export default function Header() {
	const [scrolled, setScrolled] = useState(false)

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 10)
		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	const navLinks = ['About', 'Experience', 'Skills', 'Projects', 'Contact']

	const scrollToSection = (id) => {
		const element = document.getElementById(id)
		if (element) element.scrollIntoView({ behavior: 'smooth' })
	}

	return (
		<header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
			<nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					<div className="flex items-center">
						<a href="#" className="text-2xl font-bold text-teal-400 hover:text-teal-300 transition-colors">
							Govarthanan V.
						</a>
					</div>
					<div className="hidden md:block">
						<div className="ml-10 flex items-baseline space-x-4">
							{navLinks.map((link) => (
								<button
									key={link}
									onClick={() => scrollToSection(link.toLowerCase())}
									className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
								>
									{link}
								</button>
							))}
						</div>
					</div>
				</div>
			</nav>
		</header>
	)
}
