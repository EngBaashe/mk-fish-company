'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="bg-gradient-to-r from-teal-500 via-cyan-600 to-blue-700 text-white p-2 md:p-3 shadow-2xl border-b-4 border-teal-900 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="container mx-auto flex justify-between items-center max-w-7xl">
        <Link href="/" className="flex items-center transform hover:scale-105 transition-all duration-300 group">
          <div className="bg-white bg-opacity-20 p-2 rounded-full group-hover:bg-opacity-30 group-hover:shadow-lg group-hover:shadow-cyan-400/50 transition-all duration-300">
            <Image src="/Logo/FK-Logo.svg" alt="MK Fish Company Logo" width={40} height={40} className="rounded-full md:w-[50px] md:h-[50px]" />
          </div>
          <span className="ml-3 md:ml-4 text-lg md:text-xl font-bold tracking-wide group-hover:text-cyan-100 transition-colors duration-300">MK Fish Company</span>
        </Link>
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none hover:bg-teal-800 p-2 rounded-lg transition-all duration-300 transform hover:scale-110"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        <ul className={`md:flex space-x-6 md:space-x-8 ${isOpen ? 'block animate-slide-down' : 'hidden'} md:block absolute md:relative top-full left-0 right-0 bg-gradient-to-r from-teal-500 via-cyan-600 to-blue-700 md:bg-transparent p-4 md:p-0 shadow-2xl md:shadow-none border-t md:border-t-0 border-teal-900 rounded-b-lg md:rounded-none`}>
          <li><Link href="/" className={`block md:inline relative hover:bg-teal-800 md:hover:bg-transparent hover:shadow-lg hover:shadow-cyan-400/50 px-3 md:px-4 py-3 rounded-lg transition-all duration-300 py-2 md:py-0 text-sm md:text-base font-medium hover:text-cyan-200 hover:scale-105 md:hover:scale-100 before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-cyan-200 before:transition-all before:duration-300 hover:before:w-full ${pathname === '/' ? 'bg-teal-800 text-cyan-100 before:w-full' : ''}`}>Home</Link></li>
          <li><Link href="/about" className={`block md:inline relative hover:bg-teal-800 md:hover:bg-transparent hover:shadow-lg hover:shadow-cyan-400/50 px-3 md:px-4 py-3 rounded-lg transition-all duration-300 py-2 md:py-0 text-sm md:text-base font-medium hover:text-cyan-200 hover:scale-105 md:hover:scale-100 before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-cyan-200 before:transition-all before:duration-300 hover:before:w-full ${pathname === '/about' ? 'bg-teal-800 text-cyan-100 before:w-full' : ''}`}>About</Link></li>
          <li><Link href="/products" className={`block md:inline relative hover:bg-teal-800 md:hover:bg-transparent hover:shadow-lg hover:shadow-cyan-400/50 px-3 md:px-4 py-3 rounded-lg transition-all duration-300 py-2 md:py-0 text-sm md:text-base font-medium hover:text-cyan-200 hover:scale-105 md:hover:scale-100 before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-cyan-200 before:transition-all before:duration-300 hover:before:w-full ${pathname === '/products' ? 'bg-teal-800 text-cyan-100 before:w-full' : ''}`}>Products</Link></li>
          <li><Link href="/contact" className={`block md:inline relative hover:bg-teal-800 md:hover:bg-transparent hover:shadow-lg hover:shadow-cyan-400/50 px-3 md:px-4 py-3 rounded-lg transition-all duration-300 py-2 md:py-0 text-sm md:text-base font-medium hover:text-cyan-200 hover:scale-105 md:hover:scale-100 before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-cyan-200 before:transition-all before:duration-300 hover:before:w-full ${pathname === '/contact' ? 'bg-teal-800 text-cyan-100 before:w-full' : ''}`}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}