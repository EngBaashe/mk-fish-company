'use client';

import Link from 'next/link';
import {
  RefreshCw,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  Phone,
  Mail,
  MessageCircle,
  AlertTriangle,
  ThumbsUp,
  Package
} from 'lucide-react';

export default function Returns() {
  const returnPolicy = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Freshness Guarantee",
      description: "If your seafood arrives less than fresh, we'll replace it immediately at no cost.",
      eligible: true
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Quality Issues",
      description: "Any product that doesn't meet our quality standards will be fully refunded or replaced.",
      eligible: true
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Wrong Order",
      description: "If you receive the wrong items, we'll correct it with free return shipping.",
      eligible: true
    },
    {
      icon: <XCircle className="w-6 h-6" />,
      title: "Change of Mind",
      description: "Due to food safety regulations, we cannot accept returns for personal preference.",
      eligible: false
    }
  ];

  const returnProcess = [
    {
      step: 1,
      title: "Contact Us",
      description: "Call or email within 24 hours of delivery with photos of the product",
      icon: <Phone className="w-6 h-6" />,
      time: "Within 24 hours"
    },
    {
      step: 2,
      title: "Inspection",
      description: "Our quality team reviews your claim and photos",
      icon: <Shield className="w-6 h-6" />,
      time: "1-2 hours"
    },
    {
      step: 3,
      title: "Resolution",
      description: "We approve your return and arrange pickup or replacement",
      icon: <CheckCircle className="w-6 h-6" />,
      time: "Same day"
    },
    {
      step: 4,
      title: "Refund/Replace",
      description: "Receive your refund or fresh replacement",
      icon: <RefreshCw className="w-6 h-6" />,
      time: "1-2 business days"
    }
  ];

  const contactOptions = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      description: "Speak directly with our returns specialist",
      contact: "+252 63 6819294",
      href: "tel:+252636819294",
      availability: "Available during business hours"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Support",
      description: "Send photos and details via email",
      contact: "returns@mkfishcompany.com",
      href: "mailto:returns@mkfishcompany.com",
      availability: "24/7 response within 2 hours"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Live Chat",
      description: "Instant help during business hours",
      contact: "Chat Now",
      href: "#",
      availability: "Saturday - Friday, 8AM - 7PM"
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
              <RefreshCw className="w-5 h-5" />
              <span className="text-sm font-semibold">Returns & Exchanges</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Your Satisfaction
              <span className="block text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text">
                Guaranteed
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed max-w-4xl mx-auto">
              We stand behind every product with our comprehensive freshness guarantee.
              If you're not completely satisfied, we're here to make it right.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl">
                <Clock className="w-5 h-5 text-blue-300" />
                <span className="text-blue-100">24-Hour Window</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl">
                <ThumbsUp className="w-5 h-5 text-blue-300" />
                <span className="text-blue-100">100% Satisfaction</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl">
                <Shield className="w-5 h-5 text-blue-300" />
                <span className="text-blue-100">Quality Assured</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Return Policy */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Return <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Policy</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We want you to love your seafood. Here's when we can help with returns or exchanges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {returnPolicy.map((policy, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl border-2 transition-all duration-300 ${
                  policy.eligible
                    ? 'bg-green-50 border-green-200 hover:shadow-lg hover:-translate-y-1'
                    : 'bg-red-50 border-red-200 hover:shadow-lg'
                }`}
              >
                <div className={`inline-flex p-4 rounded-xl mb-6 ${
                  policy.eligible
                    ? 'bg-green-500 text-white'
                    : 'bg-red-500 text-white'
                }`}>
                  {policy.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{policy.title}</h3>
                <p className="text-gray-600">{policy.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12">
            <div className="text-center">
              <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Important Notice</h3>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Due to food safety regulations and the perishable nature of our products,
                all return requests must be made within 24 hours of delivery.
                Please keep the original packaging and take photos before contacting us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Return Process */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Simple <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Return Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Getting your issue resolved is our top priority. Here's how it works.
            </p>
          </div>

          <div className="relative">
            {/* Process Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-200 to-cyan-200 hidden md:block"></div>

            <div className="space-y-12">
              {returnProcess.map((step, index) => (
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

      {/* Contact Options */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Help</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our returns team is ready to assist you with any questions or concerns.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {contactOptions.map((option, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-6">
                  {option.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{option.title}</h3>
                <p className="text-gray-600 mb-4">{option.description}</p>
                <Link
                  href={option.href}
                  className="inline-block font-semibold text-blue-600 hover:text-blue-700 transition-colors mb-2"
                >
                  {option.contact}
                </Link>
                <p className="text-sm text-gray-500">{option.availability}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Common Return Questions
            </h2>

            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What if my seafood arrives frozen instead of fresh?
                </h3>
                <p className="text-gray-600">
                  If you ordered fresh but received frozen, we'll arrange immediate replacement
                  with proper fresh product at no additional cost.
                </p>
              </div>

              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Can I return seafood that's been cooked?
                </h3>
                <p className="text-gray-600">
                  Unfortunately, for food safety reasons, we cannot accept returns of cooked or
                  partially consumed products. Please contact us immediately if quality issues
                  are discovered before cooking.
                </p>
              </div>

              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  How long does the refund process take?
                </h3>
                <p className="text-gray-600">
                  Approved refunds are processed within 1-2 business days and will appear
                  on your original payment method within 3-5 business days.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What should I do if I suspect quality issues?
                </h3>
                <p className="text-gray-600">
                  Stop using the product immediately, take clear photos, and contact us within
                  24 hours. Do not attempt to cook or consume suspected spoiled products.
                </p>
              </div>
            </div>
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
              Shop with Confidence
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Our quality guarantee ensures you're always satisfied with your purchase.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 rounded-xl hover:from-amber-500 hover:to-orange-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <Package className="mr-3" />
                Browse Products
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}