import Link from "next/link";
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900/80" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">About</span> Nanobubbles
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Nanobubbles are a breakthrough in nanotechnology. They offer unparalleled opportunities in many fields – from medicine to environmental protection to materials science.
          </p>
        </div>
      </section>

      <section className="relative py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-4">What are nanobubbles?</h2>
            <p className="text-gray-300 leading-relaxed">
              Nanobubbles are very small gas bubbles with a diameter of less than 1 micrometer that can be dispersed in a liquid or adsorbed on a solid surface. Nanobubbles have remarkable physical and chemical properties such as high stability, long residence time in water, large specific surface area, high gas transfer efficiency and interfacial potential, and the ability to generate free radicals. Thanks to their size and negative charge, nanobubbles maintain their stability for up to several months, which increases their effectiveness in many applications.
            </p>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-4">Applications</h2>
            <ul className="text-gray-300 space-y-3">
              <li>
                <span className="font-semibold text-white">Agriculture and horticulture:</span> the presence of nanobubbles in irrigation systems accelerates plant growth, increases flowering and inhibits the growth of algae, bacteria and microorganisms.
              </li>
              <li>
                <span className="font-semibold text-white">Water and wastewater treatment:</span> nanobubbles effectively remove contaminants by improving the flotation process, increasing aeration or generating active free radicals.
              </li>
              <li>
                <span className="font-semibold text-white">Construction:</span> the use of water with nanobubbles can reduce the absorbability and porosity of concrete, increasing its compressive strength.
              </li>
              <li>
                <span className="font-semibold text-white">Medicine:</span> water with nanobubbles is used to treat atopic dermatitis, disinfect skin and wounds, and treat burns.
              </li>
              <li>
                <span className="font-semibold text-white">Swimming Pool Industry:</span> measurable benefits in water purification and disinfection without chemicals, eliminating the pungent smell of chlorine.
              </li>
              <li>
                <span className="font-semibold text-white">Cosmetology:</span> baths in water with nanobubbles effectively cleanse and moisturize the skin, refresh and smooth the complexion.
              </li>
              <li>
                <span className="font-semibold text-white">Sports:</span> water containing oxygen and ozone nanobubbles is safe and healthy; drinking it may improve performance and recovery after exercise.
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 text-center">
          <p className="text-gray-300 mb-6">Are you wondering if your problem can be solved with nanobubbles? Write to us!</p>
          <Link href="/contact" className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-600 transition">Contact</Link>
        </div>
      </section>
    </div>
  );
}


