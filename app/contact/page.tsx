export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <section className="relative py-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900/80" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Contact</h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            For inquiries and partnerships, reach out via email or the form below.
          </p>
        </div>
      </section>

      <section className="relative py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm">
          <form className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
              <input className="w-full bg-slate-900/60 border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-400 outline-none transition" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input type="email" className="w-full bg-slate-900/60 border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-400 outline-none transition" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
              <input className="w-full bg-slate-900/60 border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-400 outline-none transition" placeholder="How can we help?" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
              <textarea rows={6} className="w-full bg-slate-900/60 border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-400 outline-none transition" placeholder="Tell us a bit about your needs" />
            </div>
            <button type="submit" className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl px-6 py-3 font-semibold transition">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}


