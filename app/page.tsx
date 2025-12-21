import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative py-24 px-4 text-center overflow-hidden bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-20"></div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Fresh Seafood Delivered to Your Door
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-fade-in animation-delay-200">
            Discover the finest selection of fresh fish and seafood products from MK Fish Company.
            Quality, sustainability, and taste in every catch.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in animation-delay-400">
            <a href="/products" className="bg-white text-blue-600 px-10 py-4 rounded-full hover:bg-gray-100 transform hover:scale-105 transition duration-300 shadow-lg font-semibold text-lg">
              View Our Products
            </a>
            <a href="/contact" className="border-2 border-white text-white px-10 py-4 rounded-full hover:bg-white hover:text-blue-600 transition duration-300 transform hover:scale-105 font-semibold text-lg">
              Contact Us
            </a>
          </div>
        </div>
        {/* Animated waves */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 fill-current text-blue-100">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-16">Why Choose MK Fish Company?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition duration-300">
              <div className="text-6xl mb-6">⚓</div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-800">Fresh Daily</h3>
              <p className="text-gray-600 text-lg">Sourced directly from local fishermen for maximum freshness.</p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition duration-300">
              <div className="text-6xl mb-6">🌍</div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-800">Sustainable</h3>
              <p className="text-gray-600 text-lg">Committed to eco-friendly fishing practices.</p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition duration-300">
              <div className="text-6xl mb-6">🏆</div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-800">Premium Quality</h3>
              <p className="text-gray-600 text-lg">Rigorous quality control ensures the best products.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Taste the Difference?</h2>
          <p className="text-2xl mb-10">Order now and experience the freshest seafood available.</p>
          <a href="/contact" className="bg-white text-blue-600 px-10 py-4 rounded-full hover:bg-gray-100 transform hover:scale-105 transition duration-300 shadow-lg font-semibold text-lg">
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
