import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

export default function App() {
  const [dark, setDark] = useState(false);
  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors">
        <Navbar dark={dark} onToggleTheme={() => setDark((d) => !d)} />
        <Hero />
      </div>
    </div>
  );
}
