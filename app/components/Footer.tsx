export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 text-sm text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Fizzy Care. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a className="hover:text-white transition-colors" href="#" aria-label="Facebook">Facebook</a>
          <a className="hover:text-white transition-colors" href="#" aria-label="Instagram">Instagram</a>
          <a className="hover:text-white transition-colors" href="#" aria-label="LinkedIn">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}


