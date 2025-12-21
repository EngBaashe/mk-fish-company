'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ShoppingCart } from 'lucide-react';

// import OrderNowButton from './OrderNowButton'; // Ensure this import is correct

// Navigation data
const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  // { label: 'Products', href: '/products' },
  { label: 'Quality', href: '/quality' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-50
      transition-all duration-300 ease-in-out
      ${isScrolled 
        ? 'bg-white/98 backdrop-blur-lg shadow-lg py-3 border-b border-blue-100' 
        : 'bg-gradient-to-r from-blue-800 via-blue-700 to-blue-900 py-4'
      }
    `}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          
          {/* Logo Section */}
          <Link 
            href="/" 
            className="flex items-center space-x-3 group"
            aria-label="MK Fish Company - Home"
          >
            <div className={`
              relative rounded-full p-2 transition-all duration-300
              group-hover:scale-105 group-hover:shadow-xl
              ${isScrolled 
                ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-md' 
                : 'bg-white/15 backdrop-blur-sm'
              }
            `}>
              <Image 
                src="/Logo/FK-Logo.svg" 
                alt="MK Fish Company Logo" 
                width={48} 
                height={48}
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className={`
                font-bold tracking-tight transition-colors duration-300
                ${isScrolled 
                  ? 'text-blue-900 text-lg md:text-xl' 
                  : 'text-white text-xl md:text-2xl'
                }
              `}>
                MK Fish Company
              </span>
              <span className={`
                text-xs font-medium transition-colors duration-300 mt-0.5
                ${isScrolled 
                  ? 'text-blue-600' 
                  : 'text-blue-100'
                }
              `}>
                Premium Seafood Since 1995
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    relative px-5 py-2.5 rounded-lg text-sm font-semibold
                    transition-all duration-200 group
                    ${isScrolled 
                      ? isActive
                        ? 'text-white bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg'
                        : 'text-gray-700 hover:text-blue-700 hover:bg-blue-50'
                      : isActive
                        ? 'text-white bg-white/25 backdrop-blur-sm shadow-inner'
                        : 'text-white/90 hover:text-white hover:bg-white/15'
                    }
                  `}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                  {!isActive && (
                    <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-400 group-hover:w-3/5 transition-all duration-300" />
                  )}
                </Link>
              );
            })}
            
            {/* Contact Info */}
            <div className={`
              ml-6 pl-6 border-l flex items-center space-x-4
              ${isScrolled ? 'border-blue-200' : 'border-blue-400/30'}
            `}>
              <a 
                href="tel:+252636819294"
                className="flex items-center space-x-2 text-sm font-semibold group"
              >
                <div className={`
                  p-2 rounded-full transition-all duration-300
                  ${isScrolled 
                    ? 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' 
                    : 'bg-white/15 text-white group-hover:bg-white group-hover:text-blue-700'
                  }
                `}>
                  <Phone className="w-4 h-4" />
                </div>
                <span className={`
                  transition-colors duration-300
                  ${isScrolled 
                    ? 'text-gray-700 group-hover:text-blue-600' 
                    : 'text-white group-hover:text-blue-100'
                  }
                `}>
                  (252) 63-6819294
                </span>
              </a>
              
              {/* Order Now Button - REPLACED LINK WITH COMPONENT */}
              {/* <OrderNowButton /> */}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`
              md:hidden p-3 rounded-xl transition-all duration-200
              hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2
              ${isScrolled 
                ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 focus:ring-blue-500' 
                : 'bg-white/20 text-white hover:bg-white/30 focus:ring-white'
              }
            `}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`
          md:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${isOpen 
            ? 'max-h-[500px] opacity-100 mt-4' 
            : 'max-h-0 opacity-0'
          }
        `}>
          <div className={`
            py-4 rounded-2xl border-2 shadow-2xl backdrop-blur-lg
            ${isScrolled 
              ? 'bg-white/95 border-blue-200' 
              : 'bg-gradient-to-b from-blue-800/95 to-blue-900/95 border-blue-400/30'
            }
          `}>
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center justify-between px-6 py-4 text-base font-semibold
                    transition-all duration-200 group
                    ${isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-inner' 
                      : isScrolled
                        ? 'text-gray-700 hover:text-blue-700 hover:bg-blue-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }
                  `}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  )}
                </Link>
              );
            })}
            
            <div className="px-6 pt-6 mt-4 border-t border-opacity-20 space-y-4">
              <a 
                href="tel:+2532636819294"
                className={`
                  flex items-center justify-center space-x-3 px-6 py-3 
                  rounded-xl font-semibold transition-all duration-200
                  ${isScrolled 
                    ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 hover:shadow-md' 
                    : 'bg-white/15 text-white hover:bg-white/25'
                  }
                `}
              >
                <Phone className="w-5 h-5" />
                <span>Call: (252) 63-6819294</span>
              </a>
              
              {/* Order Now Button - REPLACED LINK WITH COMPONENT */}
              <div className="px-6">
                {/* <OrderNowButton /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}