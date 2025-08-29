import Link from "next/link";
import AnimatedBackground from "./components/AnimatedBackground";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <AnimatedBackground />
        
        {/* Video Background */}
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="https://restoration-removing-charming-pre.trycloudflare.com/wp-content/uploads/2024/09/2.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-transparent to-slate-900/80" />
        
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="block">Invisible</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Solution
            </span>
            <span className="block">To Visible</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Problems
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Gain an edge with nanobubble technology
          </p>
          
          {/* <div className="flex items-center justify-center gap-3 mb-16">
            <div className="w-12 h-12 relative">
              <div className="absolute inset-0">
                <div className="w-10 h-10 border-2 border-white rounded-full opacity-80"></div>
                <div className="w-6 h-6 border-2 border-white rounded-full absolute top-2 left-2 opacity-60"></div>
                <div className="w-3 h-3 border border-white rounded-full absolute top-3.5 left-3.5 opacity-40"></div>
              </div>
            </div>
            <div className="text-white text-3xl md:text-4xl font-bold">Fizzy Care</div>
          </div> */}
        </div>
      </section>

      {/* Second Section */}
      <section className="relative py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-gray-300">Tiny</span> Diameter
            <br />
            <span className="text-white">Huge Possibilities</span>
          </h2>
          
          <p className="text-lg text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Nanobubbles are opening up new horizons for innovation and sustainability, changing the face of modern industry. This revolutionary technology is not only boosting productivity but also paving the way for a more sustainable future.
          </p>
          
          <Link 
            href="/about"
            className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            About Nanobubbles
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-400 font-semibold mb-4 tracking-wide uppercase">WHAT WE DO</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Our Services</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Customized Solutions</h3>
              <p className="text-gray-300 leading-relaxed">
                We provide tailored nanobubble solutions to meet the specific needs of various industries, including agriculture, aquaculture, wastewater treatment and healthcare. Our team works closely with clients to design and implement systems that maximize efficiency and effectiveness.
              </p>
              <details className="mt-4 group">
                <summary className="text-blue-400 cursor-pointer select-none">Show More</summary>
                <p className="text-gray-300 mt-2">From audits and consulting to full turnkey delivery, we align technology to your exact process, environment and KPI targets.</p>
              </details>
            </div>
            
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Installation and Maintenance</h3>
              <p className="text-gray-300 leading-relaxed">
                Our experts ensure seamless installation and integration of nanobubble generators into existing systems. We also offer comprehensive maintenance services to keep your equipment running smoothly and efficiently, minimizing downtime and maximizing productivity.
              </p>
              <details className="mt-4 group">
                <summary className="text-blue-400 cursor-pointer select-none">Show More</summary>
                <p className="text-gray-300 mt-2">Preventive service plans, on-demand support and performance checks ensure reliable outcomes throughout the lifecycle.</p>
              </details>
            </div>
            
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Research and Development</h3>
              <p className="text-gray-300 leading-relaxed">
                We are committed to continuous innovation and improvement of our nanobubble technology. Our R&amp;D team works tirelessly to develop new applications and enhance the performance of our products, ensuring that our clients always have access to the latest advancements.
              </p>
              <details className="mt-4 group">
                <summary className="text-blue-400 cursor-pointer select-none">Show More</summary>
                <p className="text-gray-300 mt-2">We test across real-world scenarios to validate efficacy, durability and ROI before scale-up.</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="relative py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Transforming Industries
              <br />
              <span className="text-gray-300">One Bubble at a Time</span>
            </h2>
            
            <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
              From agriculture to aquaculture, hydroponics to wastewater treatment, and even in the spa and wellness industry, nanobubbles are driving efficiency, reducing chemical use, and promoting eco-friendly practices. This revolutionary technology is not only boosting productivity but also paving the way for a more sustainable future.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 text-gray-400">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Fish and shrimp farming</h3>
              <div className="text-blue-400 font-semibold mb-4">▶ Improved Dissolved Oxygen Levels</div>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 text-gray-400">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Hydroponics</h3>
              <div className="text-blue-400 font-semibold mb-4">▼ Enhanced Nutrient Absorption</div>
              <p className="text-gray-300 text-sm leading-relaxed">
                The small size of nanobubbles allows them to penetrate the root zone more effectively, ensuring that nutrients are evenly distributed and readily available to the plants. This results in improved nutrient absorption and utilization, leading to healthier and more productive plants. With improved oxygenation and nutrient absorption, plants grown in hydroponic systems with nanobubble technology tend...
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 text-gray-400">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Agriculture</h3>
              <div className="text-blue-400 font-semibold mb-4">▼ Disease Prevention</div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Nanobubbles can help reduce the presence of harmful pathogens in the soil and water. Their electrochemically charged surface can attach to and degrade organic contaminants, reducing the risk of plant diseases and promoting a healthier growing environment. Nanobubbles can help improve soil structure and health by promoting the growth of beneficial microorganisms. This leads to healthier soil...
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 text-gray-400">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">SPA & Wellness</h3>
              <div className="text-blue-400 font-semibold mb-4">▲ Enhanced Skin Hydration and Healing</div>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 text-gray-400">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                  <path d="M3 3h18v18H3z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Wastewater treatment</h3>
              <div className="text-blue-400 font-semibold mb-4">▲ Increased Treatment Efficiency</div>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 text-gray-400">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                  <path d="M4 3h16v2H4zM4 19h16v2H4zM4 7h16v10H4z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Pool Industry</h3>
              <div className="text-blue-400 font-semibold mb-4">▼ Odor Control</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Future of Sustainable Innovation</h2>
          <p className="text-blue-300 mb-12">Nanobubble Insights: Where Science Meets Stats</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <div className="text-5xl font-bold text-white">40</div>
              <div className="text-green-400 font-semibold">-40%</div>
              <p className="text-gray-300 text-sm mt-2">Less chemicals needed in the processes</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <div className="text-5xl font-bold text-white">14</div>
              <div className="text-green-400 font-semibold">-14%</div>
              <p className="text-gray-300 text-sm mt-2">Reduction of BOD and COD</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <div className="text-5xl font-bold text-white">20</div>
              <div className="text-cyan-300 font-semibold">+20%</div>
              <p className="text-gray-300 text-sm mt-2">Of wastewater treatment efficiency</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <div className="text-5xl font-bold text-white">40</div>
              <div className="text-green-400 font-semibold">-40%</div>
              <p className="text-gray-300 text-sm mt-2">Less energy consumption</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Discover the vast world of Nanobubbles</h3>
          <p className="text-gray-300 mb-8">Write to us and let’s explore how nanobubbles can transform your processes.</p>
          <Link 
            href="/contact"
            className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Write to us
          </Link>
        </div>
      </section>
    </div>
  );
}
