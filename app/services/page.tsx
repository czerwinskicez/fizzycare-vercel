export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900/80" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            At Fizzy Care, we harness the power of nanobubble technology to revolutionize industries and improve processes. Our cutting-edge solutions are designed to enhance efficiency, reduce environmental impact, and deliver measurable results.
          </p>
        </div>
      </section>

      <section className="relative py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto mb-8 text-center text-gray-300">
          <p>Whether you’re looking to boost crop yields, improve water quality, or enhance industrial processes, our team of experts is here to help you achieve your goals with innovative and reliable nanobubble technology.</p>
          <p className="mt-4">We provide a range of services related to nanobubble technology in every industry sector, from auditing, consulting, design to execution and regular service.</p>
          <p className="mt-4">We are constantly conducting R+D research in order to provide our customers with state-of-the-art solutions and the highest quality products.</p>
          <p className="mt-4 font-semibold text-white">Fizzy Care is the only company that utilizes all of nanobubble generation technology</p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Auditing','Consulting','Design','Execution','Service','R+D'].map((title) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300">
              <div className="w-14 h-14 mb-5 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400" />
              <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
              <p className="text-gray-300 leading-relaxed">Expert support tailored to your needs using proven nanobubble methods.</p>
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto text-center mt-10">
          <a href="/contact" className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-600 transition">Write to us</a>
        </div>
      </section>
    </div>
  );
}


