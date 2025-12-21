'use client';

import Link from 'next/link';
import {
  Shield,
  Eye,
  Lock,
  Users,
  Mail,
  Phone,
  MapPin,
  Cookie,
  Database,
  FileText
} from 'lucide-react';

export default function Privacy() {
  const privacySections = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Information We Collect",
      content: [
        "Personal information you provide (name, email, phone, address)",
        "Order details and purchase history",
        "Payment information (processed securely by third parties)",
        "Communication preferences and feedback",
        "Website usage data and cookies"
      ]
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "How We Use Your Information",
      content: [
        "Process and fulfill your orders",
        "Provide customer service and support",
        "Send order confirmations and updates",
        "Improve our products and services",
        "Send marketing communications (with consent)",
        "Ensure website security and prevent fraud"
      ]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Information Sharing",
      content: [
        "With service providers for order fulfillment and delivery",
        "With payment processors for secure transactions",
        "As required by law or to protect our rights",
        "With your consent for specific purposes",
        "We do not sell your personal information to third parties"
      ]
    },
    {
      icon: <Cookie className="w-6 h-6" />,
      title: "Cookies and Tracking",
      content: [
        "Essential cookies for website functionality",
        "Analytics cookies to improve our service",
        "Marketing cookies for personalized ads",
        "You can control cookie preferences in your browser",
        "We use cookies to remember your preferences and cart"
      ]
    }
  ];

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "privacy@mkfishcompany.com",
      href: "mailto:privacy@mkfishcompany.com"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+252 63 6819294",
      href: "tel:+252636819294"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Address",
      value: "Hargeisa, Somaliland",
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
              <Shield className="w-5 h-5" />
              <span className="text-sm font-semibold">Privacy Policy</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Your Privacy
              <span className="block text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text">
                Matters to Us
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed max-w-4xl mx-auto">
              We are committed to protecting your personal information and being transparent
              about how we collect, use, and safeguard your data.
            </p>

            <div className="text-sm text-blue-200">
              Last updated: December 2024
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Privacy <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Overview</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At MK Fish Company, we collect and use your information responsibly to provide you with the best seafood experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {privacySections.map((section, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-6">
                  {section.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.content.map((item, idx) => (
                    <li key={idx} className="text-gray-600 text-sm flex items-start">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Privacy Policy */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Detailed Privacy Policy
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h3>
                <p className="text-gray-600 leading-relaxed">
                  This Privacy Policy explains how MK Fish Company collects, uses, discloses, and safeguards your information
                  when you visit our website or make a purchase. We respect your privacy and are committed to protecting your personal information.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Personal Information</h4>
                    <p className="text-gray-600">
                      We collect information you provide directly to us, such as when you create an account, place an order,
                      or contact us for support. This includes your name, email address, phone number, and shipping address.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Order Information</h4>
                    <p className="text-gray-600">
                      When you place an order, we collect details about the products you purchase, delivery preferences,
                      and payment information (processed securely by third-party providers).
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Usage Data</h4>
                    <p className="text-gray-600">
                      We automatically collect certain information about your device and how you interact with our website,
                      including IP address, browser type, and pages visited.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• To process and fulfill your orders</li>
                  <li>• To provide customer service and technical support</li>
                  <li>• To send you important updates about your orders</li>
                  <li>• To improve our products and services</li>
                  <li>• To send marketing communications (with your consent)</li>
                  <li>• To prevent fraud and ensure website security</li>
                  <li>• To comply with legal obligations</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">4. Information Sharing and Disclosure</h3>
                <p className="text-gray-600 mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described below:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• <strong>Service Providers:</strong> We share information with trusted third parties who help us operate our business</li>
                  <li>• <strong>Legal Requirements:</strong> We may disclose information if required by law or to protect our rights</li>
                  <li>• <strong>Business Transfers:</strong> In the event of a merger or sale, your information may be transferred</li>
                  <li>• <strong>Consent:</strong> We may share information with your explicit consent</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">5. Data Security</h3>
                <p className="text-gray-600">
                  We implement appropriate technical and organizational measures to protect your personal information against
                  unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers,
                  and regular security assessments.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">6. Your Rights</h3>
                <p className="text-gray-600 mb-4">You have the right to:</p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Access the personal information we hold about you</li>
                  <li>• Correct inaccurate or incomplete information</li>
                  <li>• Request deletion of your personal information</li>
                  <li>• Object to or restrict processing of your information</li>
                  <li>• Data portability</li>
                  <li>• Withdraw consent for marketing communications</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">7. Cookies</h3>
                <p className="text-gray-600">
                  We use cookies and similar technologies to enhance your browsing experience, analyze website traffic,
                  and personalize content. You can control cookie preferences through your browser settings.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">8. Contact Us</h3>
                <p className="text-gray-600">
                  If you have any questions about this Privacy Policy or our data practices, please contact us using the information below.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12 text-center">
            <Shield className="w-16 h-16 text-blue-600 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Questions About Privacy?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our privacy team is here to help you understand how we protect your information.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {contactInfo.map((contact, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-3">
                    {contact.icon}
                  </div>
                  <div className="text-sm text-gray-500 mb-1">{contact.label}</div>
                  <Link
                    href={contact.href}
                    className="font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    {contact.value}
                  </Link>
                </div>
              ))}
            </div>

            <p className="text-gray-500 text-sm">
              We respond to privacy inquiries within 48 hours during business hours.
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
              Shop with Confidence
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Your privacy and security are our top priorities.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 rounded-xl hover:from-amber-500 hover:to-orange-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <Database className="mr-3" />
                Browse Products
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}