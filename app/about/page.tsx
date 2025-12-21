export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold text-center text-blue-900 mb-12 animate-fade-in">About MK Fish Company</h1>
        <div className="bg-white p-10 rounded-2xl shadow-2xl transform hover:scale-105 transition duration-500">
          <div className="text-center mb-10">
            <div className="inline-block p-6 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full mb-6">
              <span className="text-5xl">🐠</span>
            </div>
          </div>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            MK Fish Company has been a trusted name in the seafood industry for over two decades.
            We are committed to providing the freshest, highest quality fish and seafood products
            to our customers, sourced sustainably from local waters.
          </p>
          <p className="text-xl text-gray-700 mb-10 leading-relaxed">
            Our mission is to bridge the gap between fishermen and consumers, ensuring that every
            product meets our stringent standards for freshness, taste, and sustainability.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl shadow-lg">
              <h2 className="text-3xl font-semibold text-blue-900 mb-6 flex items-center">
                <span className="text-4xl mr-3">🎯</span> Our Values
              </h2>
              <ul className="list-disc list-inside text-gray-700 space-y-3 text-lg">
                <li>Quality and Freshness</li>
                <li>Sustainable Fishing Practices</li>
                <li>Customer Satisfaction</li>
                <li>Community Support</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl shadow-lg">
              <h2 className="text-3xl font-semibold text-blue-900 mb-6 flex items-center">
                <span className="text-4xl mr-3">👥</span> Our Team
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                Our experienced team of seafood experts works tirelessly to select and prepare
                the finest products for our customers. From sourcing to delivery, we ensure excellence at every step.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}