import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'Waa\'ee' },
    { href: '#projects', label: 'Pirojektota' },
    { href: '#contact', label: 'Qunnamtii' },
  ];

  return (
    <header className='bg-[#0A192F] sticky top-0 z-50 shadow-md shadow-cyan-500/10'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20'>
        <a href='#' className='text-2xl font-bold text-cyan-400'>
          Jamiil H.
        </a>
        <nav className='hidden md:flex space-x-8'>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className='text-lg text-gray-300 hover:text-cyan-400 transition-colors duration-300'
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className='md:hidden'>
          <button onClick={() => setIsOpen(!isOpen)} className='text-gray-300 hover:text-cyan-400'>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className='md:hidden bg-[#0A192F] bg-opacity-95'>
          <nav className='flex flex-col items-center space-y-4 py-4'>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className='text-xl text-gray-300 hover:text-cyan-400 transition-colors duration-300'
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;