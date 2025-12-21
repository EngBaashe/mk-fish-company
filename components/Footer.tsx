'use client';

import Link from 'next/link';
import Image from 'next/image';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Shield,
  Truck,
  Fish,
  Heart
} from 'lucide-react';

const footerLinks = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Story', href: '/story' },
    { name: 'Sustainability', href: '/sustainability' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
  ],
  products: [
    { name: 'Fresh Fish', href: '/products/fresh' },
    { name: 'Frozen Seafood', href: '/products/frozen' },
    { name: 'Shellfish', href: '/products/shellfish' },
    { name: 'Smoked Fish', href: '/products/smoked' },
    { name: 'Specialty Items', href: '/products/specialty' },
  ],
  support: [
    { name: 'FAQ', href: '/faq' },
    { name: 'Shipping Info', href: '/shipping' },
    { name: 'Returns', href: '/returns' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
  ],
  wholesale: [
    { name: 'For Restaurants', href: '/wholesale' },
    { name: 'For Retailers', href: '/wholesale' },
    { name: 'Bulk Orders', href: '/wholesale' },
    { name: 'Export Services', href: '/wholesale' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/mkfish', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com/mkfish', label: 'Instagram' },
  { icon: Twitter, href: 'https://twitter.com/mkfish', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com/company/mkfish', label: 'LinkedIn' },
];

const trustBadges = [
  { icon: Shield, text: 'Certified Quality', color: 'text-blue-400' },
  { icon: Truck, text: 'Fast Delivery', color: 'text-green-400' },
  { icon: Fish, text: 'Sustainable Sourcing', color: 'text-teal-400' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Wave pattern background - Simplified */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%233b82f6' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px'
          }}
        />
      </div>

      {/* Main Footer Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-16">
        
        {/* Top Section - Brand & Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-4 mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-30"></div>
                <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 p-3 rounded-full">
                  <Image 
                    src="/Logo/FK-Logo.svg" 
                    alt="MK Fish Company Logo" 
                    width={60} 
                    height={60}
                    className="drop-shadow-lg"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  MK Fish Company
                </h2>
                <p className="text-gray-400 text-sm mt-1">Premium Seafood Since 1995</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-8 leading-relaxed">
              We bring the ocean's finest directly to your table. 
              Committed to sustainable fishing practices and unparalleled quality 
              for over two decades.
            </p>
            
            {/* Trust Badges */}
            <div className="space-y-3">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center space-x-3 text-sm">
                  <badge.icon className={`w-5 h-5 ${badge.color}`} />
                  <span className="text-gray-300">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-white mb-6">Get In Touch</h3>
                <div className="space-y-4">
                  <a
                    href="tel:+252636819294"
                    className="flex items-center space-x-4 group"
                  >
                    <div className="p-3 bg-blue-900/50 rounded-xl group-hover:bg-blue-800 transition-colors">
                      <Phone className="w-5 h-5 text-blue-300" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Call Us 24/7</p>
                      <p className="text-lg font-semibold group-hover:text-blue-300 transition-colors">
                        +252 63 6819294
                      </p>
                    </div>
                  </a>
                  
                  <a 
                    href="mailto:info@mkfishcompany.com" 
                    className="flex items-center space-x-4 group"
                  >
                    <div className="p-3 bg-blue-900/50 rounded-xl group-hover:bg-blue-800 transition-colors">
                      <Mail className="w-5 h-5 text-blue-300" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Email Us</p>
                      <p className="text-lg font-semibold group-hover:text-blue-300 transition-colors">
                        info@mkfishcompany.com
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-white mb-6">Visit Us</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-5 h-5 text-blue-300 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-300">
                        Hargeisa<br />
                        Somaliland
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Clock className="w-5 h-5 text-blue-300 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-300">
                        <span className="font-semibold">Saturday - Friday:</span> 08:00 AM to 07:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold text-white mb-6 capitalize">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-blue-300 transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <p className="text-gray-400 mr-4">Follow us:</p>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-800 hover:bg-blue-700 rounded-xl transition-all duration-200 group hover:-translate-y-1"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="flex-1 max-w-md">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email for updates"
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Copyright & Legal */}
          <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p className="mb-4 md:mb-0">
              &copy; {currentYear} MK Fish Company. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <Link href="/privacy" className="hover:text-blue-300 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-blue-300 transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="hover:text-blue-300 transition-colors">
                Sitemap
              </Link>
              <div className="flex items-center space-x-2 text-gray-400">
                <Heart className="w-4 h-4 text-red-400" />
                <span>Made with love for seafood lovers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}