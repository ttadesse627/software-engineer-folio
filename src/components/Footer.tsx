import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: <Github />, href: '#' },
    { icon: <Linkedin />, href: '#' },
    { icon: <Twitter />, href: '#' },
  ];

  return (
    <footer className='bg-[#081428] border-t border-gray-800 py-8'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400'>
        <div className='flex justify-center space-x-6 mb-4'>
          {socialLinks.map((link, index) => (
            <a key={index} href={link.href} className='hover:text-cyan-400 transition-colors duration-300'>
              {link.icon}
            </a>
          ))}
        </div>
        <p>&copy; {new Date().getFullYear()} Jamiil Hassan. Mirgi hundi seeraan eegamaadha.</p>
      </div>
    </footer>
  );
};

export default Footer;