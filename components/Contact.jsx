import React from 'react'

export default function Contact() {
	return (
		<section id="contact" className="py-20 md:py-32 text-center">
			<div className="text-center mb-12">
				<h2 className="text-4xl font-bold text-white">Get In Touch</h2>
				<div className="h-1 w-20 bg-teal-500 mx-auto mt-4"></div>
			</div>
			<p className="max-w-2xl mx-auto text-lg text-gray-300 mb-8">
				I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out. Let's build something amazing together!
			</p>
			<a
				href="mailto:govaredu@gmail.com"
				className="inline-block px-10 py-4 bg-teal-500 text-white font-bold text-lg rounded-md hover:bg-teal-600 transition-all duration-300 transform hover:scale-105"
			>
				Say Hello
			</a>
		</section>
	)
}
