'use client';

import { useState } from 'react';
import Image from "next/image";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare,
  Users,
  Truck,
  Package,
  Building,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Heart,
  Star
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    contactMethod: 'email',
    department: 'general'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const departments = [
    { id: 'general', name: 'General Inquiry', icon: <MessageSquare className="w-5 h-5" />, color: 'blue' },
    { id: 'sales', name: 'Sales & Orders', icon: <Package className="w-5 h-5" />, color: 'green' },
    { id: 'wholesale', name: 'Wholesale', icon: <Building className="w-5 h-5" />, color: 'purple' },
    { id: 'support', name: 'Customer Support', icon: <Users className="w-5 h-5" />, color: 'orange' },
    { id: 'quality', name: 'Quality Assurance', icon: <CheckCircle className="w-5 h-5" />, color: 'cyan' },
    { id: 'logistics', name: 'Delivery & Logistics', icon: <Truck className="w-5 h-5" />, color: 'indigo' },
  ];

  const contactMethods = [
    {
      title: "Phone Support",
      description: "Speak directly with our team",
      icon: <Phone className="w-8 h-8" />,
      details: [
        { label: "General Inquiries", value: "(555) 123-4567" },
        { label: "Wholesale Orders", value: "(555) 123-4568" },
        { label: "Customer Support", value: "(555) 123-4569" }
      ],
      hours: "Mon-Fri: 8AM-6PM | Sat: 9AM-4PM",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Email Us",
      description: "Send us a detailed message",
      icon: <Mail className="w-8 h-8" />,
      details: [
        { label: "General", value: "info@mkfishcompany.com" },
        { label: "Sales", value: "sales@mkfishcompany.com" },
        { label: "Support", value: "support@mkfishcompany.com" }
      ],
      responseTime: "Response within 24 hours",
      color: "from-emerald-500 to-teal-500"
    },
    {
      title: "Visit Us",
      description: "Our headquarters and facility",
      icon: <MapPin className="w-8 h-8" />,
      details: [
        { label: "Address", value: "123 Ocean Drive" },
        { label: "City", value: "Coastal City, CC 12345" },
        { label: "Country", value: "United States" }
      ],
      hours: "Mon-Fri: 9AM-5PM (By appointment)",
      color: "from-amber-500 to-orange-500"
    },
  ];

  const socialMedia = [
    { platform: 'Facebook', handle: '@mkfishco', icon: <Facebook className="w-5 h-5" />, color: 'bg-blue-600' },
    { platform: 'Instagram', handle: '@mkfishcompany', icon: <Instagram className="w-5 h-5" />, color: 'bg-pink-600' },
    { platform: 'Twitter', handle: '@mkfishco', icon: <Twitter className="w-5 h-5" />, color: 'bg-sky-500' },
    { platform: 'LinkedIn', handle: 'MK Fish Company', icon: <Linkedin className="w-5 h-5" />, color: 'bg-blue-700' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Here you would typically send to your backend
      console.log('Form submitted:', formData);
      
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        contactMethod: 'email',
        department: 'general'
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      setSubmitError('There was an error submitting your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Let&apos;s Connect
              <span className="block text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text">
                & Build Something Great
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Whether you&apos;re looking for premium seafood, have questions about our products, 
              or want to discuss a partnership, we&apos;re here to help.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto mt-12">
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">24/7</div>
                <div className="text-blue-200 text-sm">Online Orders</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">2h</div>
                <div className="text-blue-200 text-sm">Avg. Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">100%</div>
                <div className="text-blue-200 text-sm">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Multiple Ways to <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Reach Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the contact method that works best for you
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${method.color} text-white mb-6`}>
                  {method.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{method.title}</h3>
                <p className="text-gray-600 mb-6">{method.description}</p>
                
                <div className="space-y-3 mb-6">
                  {method.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 mr-3 flex-shrink-0"></div>
                      <div>
                        <div className="text-sm text-gray-500">{detail.label}</div>
                        <div className="font-medium text-gray-900">{detail.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {method.hours && (
                  <div className="flex items-center text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
                    <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>{method.hours}</span>
                  </div>
                )}

                {method.responseTime && (
                  <div className="flex items-center text-sm text-emerald-600 bg-emerald-50 rounded-lg p-3 mt-3">
                    <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>{method.responseTime}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <div className="flex items-center mb-8">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg text-white mr-4">
                    <Send className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">Send Us a Message</h2>
                    <p className="text-gray-600">We&apos;ll get back to you within 24 hours</p>
                  </div>
                </div>

                {/* Success/Error Messages */}
                {submitSuccess && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <div>
                      <div className="font-medium text-green-900">Message Sent Successfully!</div>
                      <div className="text-green-700 text-sm">We&apos;ll get back to you shortly.</div>
                    </div>
                  </div>
                )}

                {submitError && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
                    <AlertCircle className="w-5 h-5 text-red-600 mr-3" />
                    <div className="text-red-700">{submitError}</div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Department Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      What can we help you with?
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {departments.map((dept) => (
                        <button
                          type="button"
                          key={dept.id}
                          onClick={() => setFormData(prev => ({ ...prev, department: dept.id }))}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            formData.department === dept.id
                              ? `border-${dept.color}-500 bg-${dept.color}-50`
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className={`text-${dept.color}-600 mb-1`}>{dept.icon}</div>
                          <div className="text-sm font-medium text-gray-900">{dept.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="John Smith"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="How can we help?"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                      placeholder="Please provide details about your inquiry..."
                    />
                  </div>

                  <div>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        required
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                      />
                      <span className="ml-2 text-sm text-gray-600">
                        I agree to the privacy policy and terms of service
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </button>

                  <div className="text-center text-sm text-gray-500">
                    <p>We respect your privacy and will never share your information</p>
                  </div>
                </form>
              </div>
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="relative h-64 bg-gradient-to-br from-blue-100 to-cyan-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                      <div className="text-gray-900 font-semibold">123 Ocean Drive</div>
                      <div className="text-gray-600">Coastal City, CC 12345</div>
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <a
                      href="https://maps.google.com/?q=123+Ocean+Drive+Coastal+City"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow text-sm font-medium text-gray-700"
                    >
                      Open in Maps
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Business Hours</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Monday - Friday</span>
                      <span className="font-medium">8:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Saturday</span>
                      <span className="font-medium">9:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Sunday</span>
                      <span className="font-medium">10:00 AM - 2:00 PM</span>
                    </div>
                    <div className="pt-3 border-t">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="w-4 h-4 mr-2" />
                        <span>Emergency orders: 24/7 via phone</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Connect With Us</h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className={`flex items-center p-3 rounded-lg text-white ${social.color} hover:opacity-90 transition-opacity`}
                    >
                      {social.icon}
                      <div className="ml-3">
                        <div className="text-sm font-medium">{social.platform}</div>
                        <div className="text-xs opacity-90">{social.handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-gradient-to-r from-blue-900 to-cyan-900 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-bold mb-4">Quick Resources</h3>
                <div className="space-y-3">
                  <a href="/faq" className="flex items-center justify-between p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                    <div className="flex items-center">
                      <MessageSquare className="w-5 h-5 mr-3" />
                      <span>FAQ & Help Center</span>
                    </div>
                    <ChevronRight className="w-5 h-5" />
                  </a>
                  <a href="/products" className="flex items-center justify-between p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                    <div className="flex items-center">
                      <Package className="w-5 h-5 mr-3" />
                      <span>Product Catalog</span>
                    </div>
                    <ChevronRight className="w-5 h-5" />
                  </a>
                  <a href="/quality" className="flex items-center justify-between p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 mr-3" />
                      <span>Quality Standards</span>
                    </div>
                    <ChevronRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Ready to Start Your Seafood Journey?
              </h2>
              <p className="text-xl text-gray-600 mb-10">
                Join thousands of satisfied customers who trust MK Fish Company for premium seafood.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a
                  href="tel:+15551234567"
                  className="group inline-flex items-center justify-center px-8 py-4 text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                >
                  <Phone className="mr-3" />
                  Call Now
                  <Star className="ml-3 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="mailto:orders@mkfishcompany.com"
                  className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transition-all duration-300"
                >
                  <Mail className="mr-3" />
                  Email for Quote
                  <Heart className="ml-3 group-hover:scale-110 transition-transform" />
                </a>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex flex-col md:flex-row justify-center items-center gap-8">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span className="text-gray-700">No commitment required</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span className="text-gray-700">Free consultation</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span className="text-gray-700">Customized solutions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}