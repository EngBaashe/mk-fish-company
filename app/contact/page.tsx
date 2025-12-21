export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-5xl font-bold text-center text-blue-900 mb-12 animate-fade-in">Contact Us</h1>
        <div className="bg-white p-10 rounded-2xl shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="animate-fade-in animation-delay-200">
              <h2 className="text-3xl font-semibold text-blue-900 mb-6 flex items-center">
                <span className="text-4xl mr-3">📞</span> Get in Touch
              </h2>
              <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                Have questions about our products or services? We'd love to hear from you.
                Reach out to us using the information below or fill out the contact form.
              </p>
              <div className="space-y-6">
                <div className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl hover:shadow-lg transition duration-300">
                  <span className="text-blue-600 mr-4 text-2xl">📍</span>
                  <span className="text-gray-800 text-lg">123 Ocean Drive, Coastal City, CC 12345</span>
                </div>
                <div className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl hover:shadow-lg transition duration-300">
                  <span className="text-blue-600 mr-4 text-2xl">📞</span>
                  <span className="text-gray-800 text-lg">(555) 123-4567</span>
                </div>
                <div className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl hover:shadow-lg transition duration-300">
                  <span className="text-blue-600 mr-4 text-2xl">✉️</span>
                  <span className="text-gray-800 text-lg">info@mkfishcompany.com</span>
                </div>
              </div>
            </div>
            <div className="animate-fade-in animation-delay-400">
              <h2 className="text-3xl font-semibold text-blue-900 mb-6 flex items-center">
                <span className="text-4xl mr-3">💌</span> Send us a Message
              </h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-lg font-medium text-gray-700 mb-2">Name</label>
                  <input type="text" id="name" name="name" className="mt-1 block w-full border-blue-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-4 transition duration-300" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-lg font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" id="email" name="email" className="mt-1 block w-full border-blue-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-4 transition duration-300" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-lg font-medium text-gray-700 mb-2">Message</label>
                  <textarea id="message" name="message" rows={5} className="mt-1 block w-full border-blue-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-4 transition duration-300"></textarea>
                </div>
                <button type="submit" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition duration-300 shadow-lg w-full font-semibold text-lg">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}