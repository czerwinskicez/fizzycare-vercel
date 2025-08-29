export default function MissionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900/80" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Our Mission</h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            At Fizzy Care, we are dedicated to revolutionizing industries through the power of nanobubble technology. As the undisputed leader in this field, we pride ourselves on being a 100% Polish company, utilizing Polish products in our innovative solutions. Our mission is to provide cutting-edge, sustainable, and efficient solutions that address the unique challenges faced by various industries.
          </p>
        </div>
      </section>

      <section className="relative py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-4">Our Team</h2>
            <p className="text-gray-300 leading-relaxed mb-4">Our team consists of scientists and engineers with extensive knowledge and experience in fields such as:</p>
            <ul className="text-gray-300 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <li>Chemical Engineering</li>
              <li>Process Engineering</li>
              <li>Bioengineering</li>
              <li>Environmental Engineering</li>
              <li>Energy</li>
              <li>Aerospace</li>
            </ul>
            <p className="text-gray-300 leading-relaxed mt-4">This diverse expertise allows us to guarantee professional and effective solutions to your problems. We are committed to continuous research and development, ensuring that our technology remains at the forefront of innovation.</p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-4">Our Core Values</h2>
            <ul className="text-gray-300 space-y-3">
              <li><span className="text-white font-semibold">Forward-Thinking:</span> We strive to push the boundaries of what is possible with nanobubble technology, constantly seeking new applications and improvements.</li>
              <li><span className="text-white font-semibold">Innovative:</span> We are dedicated to creating environmentally friendly solutions that reduce waste and promote sustainability.</li>
              <li><span className="text-white font-semibold">Zealous:</span> Our commitment to quality and excellence drives us to deliver the best products and services to our clients.</li>
              <li><span className="text-white font-semibold">Zestful Collaboration:</span> We believe in working closely with our clients to understand their needs and provide tailored solutions that meet their specific requirements.</li>
              <li><span className="text-white font-semibold">Yielding Integrity:</span> We uphold the highest standards of integrity and transparency in all our dealings.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="relative py-6 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-300 mb-4">At Fizzy Care, we believe that even the smallest thing can change the course of history forever. Our mission is to harness the potential of nanobubbles to create a better, more sustainable future for all.</p>
          <p className="text-gray-300">Do you have any questions? Write to us!</p>
        </div>
      </section>
    </div>
  );
}


