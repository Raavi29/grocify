import { useState } from 'react';
import { motion } from 'framer-motion';

const LINKS = ['Home', 'About Us', 'Process', 'Contact Us'];

export default function Navbar({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  function handleSearch(e) {
    e.preventDefault();
    console.log('search:', query); // brief: search input should console.log the text
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-orange-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="#Home" className="text-xl font-bold text-brand">Grocify Website</a>

        {/* desktop menu */}
        <ul className="hidden md:flex gap-8">
          {LINKS.map((l) => (
            <li key={l}>
              <a href={`#${l.replace(/\s/g, '')}`}
                 className="text-gray-700 dark:text-gray-200 hover:text-brand transition-colors">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <form onSubmit={handleSearch} className="flex items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="px-3 py-1.5 rounded-l-md border border-orange-200 focus:outline-none focus:ring-2 focus:ring-brand text-sm dark:bg-gray-800 dark:border-gray-700"
            />
            <button className="px-3 py-1.5 rounded-r-md bg-brand text-white text-sm">🔍</button>
          </form>
          <button aria-label="Wishlist" className="text-xl">🤍</button>
          <button aria-label="Cart" className="text-xl">🛒</button>
          <button aria-label="Toggle theme" onClick={onToggleTheme} className="text-xl">
            {dark ? '☀️' : '🌙'}
          </button>
        </div>

        {/* mobile hamburger */}
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="md:hidden px-4 pb-4 bg-white dark:bg-gray-900"
        >
          <ul className="flex flex-col gap-3 pt-2">
            {LINKS.map((l) => (
              <li key={l}>
                <a href={`#${l.replace(/\s/g, '')}`} onClick={() => setOpen(false)}
                   className="block text-gray-700 dark:text-gray-200 hover:text-brand">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <form onSubmit={handleSearch} className="flex mt-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="flex-1 px-3 py-1.5 rounded-l-md border border-orange-200 text-sm dark:bg-gray-800 dark:border-gray-700"
            />
            <button className="px-3 py-1.5 rounded-r-md bg-brand text-white text-sm">🔍</button>
          </form>
        </motion.div>
      )}
    </nav>
  );
}
