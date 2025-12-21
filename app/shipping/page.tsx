'use client';

import Link from 'next/link';
import {
  Truck,
  Clock,
  MapPin,
  Package,
  Shield,
  CheckCircle,
  Thermometer,
  Plane,
  Car,
  Anchor,
  Phone,
  Mail
} from 'lucide-react';

export default function Shipping() {
  const shippingOptions = [
    {
      icon: <Car className="w-8 h-8" />,
      title: "Local Delivery",
      description: "Same-day delivery in Hargeisa and surrounding areas",
      time: "2-4 hours",
      cost: "Free on orders $50+",
      features: ["Temperature controlled", "Real-time tracking", "Signature required"]
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Regional Shipping",
      description: "Overnight delivery across Somaliland",
      time: "Next business day",
      cost: "$15 - $25",
      features: ["Dry ice packaging", "Insulated containers", "Morning delivery"]
    },
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Express Shipping",
      description: "Air freight for international orders",
      time: "2-3 business days",
      cost: "Quote upon request",
      features: ["Customs clearance", "Temperature monitoring", "Priority handling"]
    }
  ];

  const shippingProcess = [
    {
      step: 1,
      title: "Order Processing",
      description: "Your order is carefully prepared with fresh ice and insulated packaging",
      icon: <Package className="w-6 h-6" />,
      time: "30 minutes"
    },
    {
      step: 2,
      title: "Quality Check",
      description: "Final inspection by our quality team before shipping",
      icon: <Shield className="w-6 h-6" />,
      time: "15 minutes"
    },
    {
      step: 3,
      title: "Temperature Control",
      description: "Products packed with dry ice and thermal monitoring devices",
      icon: <Thermometer className="w-6 h-6" />,
      time: "10 minutes"
    },
    {
      step: 4,
      title: "Secure Delivery",
      description: "Tracked delivery with signature confirmation",
      icon: <Truck className="w-6 h-6" />,
      time: "2-24 hours"
    }
  ];

  const shippingTips = [
    {
      icon: <Thermometer className="w-6 h-6" />,
      title: "Temperature Matters",
      description: "Our shipments maintain 32°F throughout transit using advanced cooling technology."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Freshness Guaranteed",
      description: "All products arrive with our 100% freshness guarantee or your money back."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Time-Critical Delivery",
      description: "We prioritize seafood delivery to ensure maximum freshness upon arrival."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Quality Assurance",
      description: "Every shipment includes quality certificates and handling instructions."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="text-center text-white">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Truck className="w-5 h-5" />
              <span className="text-sm font-semibold">Shipping & Delivery</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Fresh Seafood
              <span className="block text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text">
                Delivered Fast
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed max-w-4xl mx-auto">
              From our docks to your door, we ensure every shipment maintains optimal
              temperature and arrives with guaranteed freshness.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Clock className="w-8 h-8 text-blue-300 mx-auto mb-4" />
                <div className="text-2xl font-bold mb-2">2-4 Hours</div>
                <div className="text-blue-200">Local Delivery</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Thermometer className="w-8 h-8 text-blue-300 mx-auto mb-4" />
                <div className="text-2xl font-bold mb-2">32°F</div>
                <div className="text-blue-200">Controlled Temperature</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Shield className="w-8 h-8 text-blue-300 mx-auto mb-4" />
                <div className="text-2xl font-bold mb-2">100%</div>
                <div className="text-blue-200">Freshness Guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Options */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Shipping <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Options</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the delivery method that best fits your needs and location.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {shippingOptions.map((option, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-6">
                  {option.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{option.title}</h3>
                <p className="text-gray-600 mb-6">{option.description}</p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Delivery Time:</span>
                    <span className="font-semibold text-gray-900">{option.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Cost:</span>
                    <span className="font-semibold text-gray-900">{option.cost}</span>
                  </div>
                </div>

                <ul className="space-y-2">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Process */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Shipping Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every order goes through our meticulous process to ensure maximum freshness.
            </p>
          </div>

          <div className="relative">
            {/* Process Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-200 to-cyan-200 hidden md:block"></div>

            <div className="space-y-12">
              {shippingProcess.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}
                >
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} mb-6 md:mb-0`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full text-white font-bold">
                          {step.step}
                        </div>
                        <div className="text-blue-600">
                          {step.icon}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600 mb-3">{step.description}</p>
                      <div className="text-sm text-blue-600 font-semibold">{step.time}</div>
                    </div>
                  </div>
                  <div className="relative z-10 hidden md:block">
                    <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-full md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Tips */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Shipping <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Excellence</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What sets our shipping apart from the competition.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {shippingTips.map((tip, index) => (
              <div
                key={index}
                className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-6">
                  {tip.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{tip.title}</h3>
                <p className="text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl text-center">
            <Anchor className="w-16 h-16 text-blue-600 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Questions About Shipping?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our shipping specialists are here to help with any questions about delivery options,
              tracking, or special requirements.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <a
                href="tel:+252636819294"
                className="flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-4 rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 hover:shadow-lg"
              >
                <Phone className="w-5 h-5" />
                <span className="font-semibold">+252 63 6819294</span>
              </a>
              <a
                href="mailto:info@mkfishcompany.com"
                className="flex items-center justify-center space-x-3 bg-white border-2 border-blue-500 text-blue-600 px-6 py-4 rounded-xl hover:bg-blue-50 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
                <span className="font-semibold">Email Us</span>
              </a>
            </div>

            <p className="text-gray-500">
              Operating hours: Saturday - Friday, 08:00 AM to 07:00 PM
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready for Fresh Delivery?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Experience our premium shipping service with guaranteed freshness.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 rounded-xl hover:from-amber-500 hover:to-orange-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <Package className="mr-3" />
                Order Now
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}