import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center mb-6">
              <Image src="/Logo/FK-Logo.svg" alt="MK Fish Company Logo" width={50} height={50} />
              <span className="ml-3 text-xl font-bold">MK Fish Company</span>
            </Link>
            <p className="text-gray-300 mb-6 text-lg">
              Fresh seafood delivered to your door. Quality, sustainability, and taste in every catch.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition duration-300 text-lg">📘 Facebook</a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-300 text-lg">📷 Instagram</a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-300 text-lg">🐦 Twitter</a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-white transition duration-300 text-lg">🏠 Home</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition duration-300 text-lg">ℹ️ About</Link></li>
              <li><Link href="/products" className="text-gray-400 hover:text-white transition duration-300 text-lg">🛒 Products</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition duration-300 text-lg">📞 Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Info</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center text-lg"><span className="mr-2">📍</span> 123 Ocean Drive</li>
              <li className="flex items-center text-lg"><span className="mr-2">📞</span> (555) 123-4567</li>
              <li className="flex items-center text-lg"><span className="mr-2">✉️</span> info@mkfishcompany.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
          <p className="text-lg">&copy; 2024 MK Fish Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}