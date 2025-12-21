export default function Products() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-5xl font-bold text-center text-blue-900 mb-12 animate-fade-in">Our Products & Services</h1>

        {/* Products Section */}
        <section className="mb-20">
          <h2 className="text-4xl font-semibold text-blue-900 mb-12 text-center">Fresh Seafood Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition duration-300 animate-fade-in">
              <div className="text-6xl mb-6 text-center">🐟</div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 text-center">Salmon</h3>
              <p className="text-gray-600 text-center text-lg">Premium Atlantic salmon, fresh and sustainably sourced.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition duration-300 animate-fade-in animation-delay-200">
              <div className="text-6xl mb-6 text-center">🦐</div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 text-center">Shrimp</h3>
              <p className="text-gray-600 text-center text-lg">Juicy shrimp, perfect for any seafood dish.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition duration-300 animate-fade-in animation-delay-400">
              <div className="text-6xl mb-6 text-center">🐙</div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 text-center">Octopus</h3>
              <p className="text-gray-600 text-center text-lg">Tender octopus, ideal for Mediterranean cuisine.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition duration-300 animate-fade-in">
              <div className="text-6xl mb-6 text-center">🦞</div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 text-center">Lobster</h3>
              <p className="text-gray-600 text-center text-lg">Fresh Maine lobster, a delicacy for special occasions.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition duration-300 animate-fade-in animation-delay-200">
              <div className="text-6xl mb-6 text-center">🐚</div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 text-center">Clams</h3>
              <p className="text-gray-600 text-center text-lg">Sweet and briny clams, harvested daily.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition duration-300 animate-fade-in animation-delay-400">
              <div className="text-6xl mb-6 text-center">🐟</div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 text-center">Tuna</h3>
              <p className="text-gray-600 text-center text-lg">High-quality tuna steaks for grilling or sashimi.</p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section>
          <h2 className="text-4xl font-semibold text-blue-900 mb-12 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300 animate-fade-in">
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 flex items-center">
                <span className="text-3xl mr-3">📋</span> Custom Orders
              </h3>
              <p className="text-gray-600 text-lg">Tailored seafood selections for restaurants and events.</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300 animate-fade-in animation-delay-200">
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 flex items-center">
                <span className="text-3xl mr-3">🚛</span> Delivery Service
              </h3>
              <p className="text-gray-600 text-lg">Fast and reliable delivery to your doorstep.</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300 animate-fade-in animation-delay-400">
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 flex items-center">
                <span className="text-3xl mr-3">💼</span> Consultation
              </h3>
              <p className="text-gray-600 text-lg">Expert advice on seafood selection and preparation.</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300 animate-fade-in">
              <h3 className="text-2xl font-semibold mb-4 text-blue-800 flex items-center">
                <span className="text-3xl mr-3">🏢</span> Wholesale
              </h3>
              <p className="text-gray-600 text-lg">Bulk orders for retailers and distributors.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}