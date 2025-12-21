'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  MessageCircle,
  Fish,
  Shield,
  Truck,
  Clock
} from 'lucide-react';

export default function FAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "How fresh is your seafood?",
      answer: "Our seafood is sourced daily from local fishermen and delivered within 24-48 hours of harvest. We use temperature-controlled transportation to maintain optimal freshness from ocean to table."
    },
    {
      question: "What types of seafood do you offer?",
      answer: "We offer a wide variety of fresh and frozen seafood including salmon, tuna, cod, shrimp, lobster, crab, oysters, clams, and specialty items. All products are sustainably sourced."
    },
    {
      question: "How do you ensure quality and safety?",
      answer: "Every product undergoes rigorous quality inspection by our marine biology experts. We're HACCP certified and follow FDA guidelines. We also conduct regular testing for contaminants and freshness."
    },
    {
      question: "What are your delivery options?",
      answer: "We offer same-day delivery in Hargeisa and surrounding areas. For longer distances, we provide overnight shipping with dry ice packaging to ensure freshness. Orders over $50 qualify for free delivery."
    },
    {
      question: "Do you offer wholesale pricing?",
      answer: "Yes, we provide competitive wholesale pricing for restaurants, retailers, and food service businesses. Contact our sales team for bulk order pricing and partnership opportunities."
    },
    {
      question: "What is your return policy?",
      answer: "We stand behind our quality guarantee. If you're not completely satisfied with your order, contact us within 24 hours of delivery for a full refund or replacement. Freshness guaranteed."
    },
    {
      question: "How should I store fresh seafood?",
      answer: "Fresh seafood should be stored in the coldest part of your refrigerator (32-38°F) and consumed within 1-2 days. For longer storage, freeze at 0°F or below for up to 3 months."
    },
    {
      question: "Are your products sustainable?",
      answer: "Absolutely. We partner with MSC-certified fisheries and follow sustainable fishing practices. We're committed to protecting marine ecosystems and supporting local fishing communities."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, debit cards, and mobile payment options. For wholesale accounts, we also offer net terms with approved credit."
    },
    {
      question: "Do you offer cooking instructions?",
      answer: "Yes! Each order includes detailed cooking instructions and recipes. Our website also features a comprehensive recipe section with seafood preparation tips from our culinary experts."
    }
  ];

  const quickHelp = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      description: "Speak directly with our experts",
      contact: "+252 63 6819294",
      href: "tel:+252636819294"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Support",
      description: "Get detailed answers via email",
      contact: "info@mkfishcompany.com",
      href: "mailto:info@mkfishcompany.com"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Live Chat",
      description: "Instant help during business hours",
      contact: "Available 8AM - 7PM",
      href: "#"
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
              <HelpCircle className="w-5 h-5" />
              <span className="text-sm font-semibold">Frequently Asked Questions</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Got Questions?
              <span className="block text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text">
                We've Got Answers
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed max-w-4xl mx-auto">
              Everything you need to know about our premium seafood products,
              ordering process, and commitment to quality.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl">
                <Shield className="w-5 h-5 text-blue-300" />
                <span className="text-blue-100">Quality Guaranteed</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl">
                <Truck className="w-5 h-5 text-blue-300" />
                <span className="text-blue-100">Fast Delivery</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl">
                <Clock className="w-5 h-5 text-blue-300" />
                <span className="text-blue-100">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Common <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Questions</span>
            </h2>
            <p className="text-xl text-gray-600">
              Find quick answers to the most frequently asked questions about our services.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200 rounded-2xl"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-blue-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                </button>

                {openFAQ === index && (
                  <div className="px-8 pb-6">
                    <div className="border-t border-gray-100 pt-6">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Help Section */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Need More <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Help?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our expert team is here to assist you with any questions or special requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {quickHelp.map((help, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-6">
                  {help.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{help.title}</h3>
                <p className="text-gray-600 mb-4">{help.description}</p>
                <Link
                  href={help.href}
                  className="inline-block font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  {help.contact}
                </Link>
              </div>
            ))}
          </div>

          {/* Additional Resources */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Additional Resources
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link
                href="/products"
                className="group bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <Fish className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-gray-900 mb-2">Product Guide</h4>
                <p className="text-gray-600 text-sm">Explore our complete seafood selection</p>
              </Link>

              <Link
                href="/shipping"
                className="group bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <Truck className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-gray-900 mb-2">Shipping Info</h4>
                <p className="text-gray-600 text-sm">Delivery options and timeframes</p>
              </Link>

              <Link
                href="/quality"
                className="group bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <Shield className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-gray-900 mb-2">Quality Standards</h4>
                <p className="text-gray-600 text-sm">Our commitment to excellence</p>
              </Link>

              <Link
                href="/contact"
                className="group bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <MessageCircle className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-gray-900 mb-2">Contact Us</h4>
                <p className="text-gray-600 text-sm">Get in touch with our team</p>
              </Link>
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
              Ready to Order Premium Seafood?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Experience the difference that fresh, sustainable seafood can make in your meals.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 rounded-xl hover:from-amber-500 hover:to-orange-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <Fish className="mr-3" />
                Shop Now
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}