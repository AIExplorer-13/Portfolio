import React from 'react'

export default function Hero() {
	const scrollToSection = (id) => {
		const element = document.getElementById(id)
		if (element) element.scrollIntoView({ behavior: 'smooth' })
	}

	return (
		<section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
			<div className="absolute inset-0 bg-grid-gray-700/[0.2] [mask-image:linear-gradient(to_bottom,white_5%,transparent_95%)]"></div>
			<div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

			<div className="text-center z-10">
				<h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-blue-400">
					Govarthanan V
				</h1>
				<p className="text-xl md:text-2xl text-gray-300 mb-2">
					Trainee Software Engineer 1 | Mphasis
				</p>
				<p className="max-w-2xl mx-auto text-gray-400 mb-8">
					AI Enthu
				</p>
				<div className="flex justify-center gap-4">
					<button
						onClick={() => scrollToSection('projects')}
						className="px-8 py-3 bg-teal-500 text-white font-semibold rounded-md hover:bg-teal-600 transition-all duration-300 transform hover:scale-105"
					>
						View My Work
					</button>
					<button
						onClick={() => scrollToSection('contact')}
						className="px-8 py-3 bg-gray-700 text-white font-semibold rounded-md hover:bg-gray-600 transition-all duration-300 transform hover:scale-105"
					>
						Get In Touch
					</button>
				</div>
			</div>
		</section>
	)
}
