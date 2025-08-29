export default function ContactPage() {
  return (
    <section className="prose prose-slate max-w-none">
      <h1>Contact</h1>
      <p>
        For inquiries and partnerships, reach out via email or the form below.
      </p>
      <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
        <input className="border border-gray-300 rounded-md px-3 py-2" placeholder="Name" />
        <input className="border border-gray-300 rounded-md px-3 py-2" placeholder="Email" />
        <input className="border border-gray-300 rounded-md px-3 py-2 sm:col-span-2" placeholder="Subject" />
        <textarea className="border border-gray-300 rounded-md px-3 py-2 sm:col-span-2" rows={5} placeholder="Message" />
        <button type="submit" className="inline-flex items-center justify-center bg-gray-900 text-white rounded-md px-4 py-2 sm:col-span-2">Send</button>
      </form>
    </section>
  );
}


