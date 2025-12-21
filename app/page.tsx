'use client';

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  Fish,
  Shield,
  Truck,
  Clock,
  Award,
  Leaf,
  Users,
  CheckCircle,
  Star,
  ChevronRight
} from 'lucide-react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [bubbles, setBubbles] = useState<{left: string; top: string; width: string; height: string; animationDelay: string; animationDuration: string;}[]>([]);

  useEffect(() => {
    setMounted(true);
    // Generate bubbles data once on mount
    const bubbleData = [...Array(20)].map((_, i) => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: `${Math.random() * 40 + 10}px`,
      height: `${Math.random() * 40 + 10}px`,
      animationDelay: `${Math.random() * 2}s`,
      animationDuration: `${Math.random() * 3 + 2}s`
    }));
    setBubbles(bubbleData);
  }, []);
  const features = [
    {
      icon: <Fish className="w-8 h-8" />,
      title: "Fresh Daily Catch",
      description: "Sourced directly from local fishermen within 24 hours of catch",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Sustainable Practices",
      description: "Eco-friendly fishing methods that protect marine ecosystems",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quality Guaranteed",
      description: "Rigorous quality control and food safety certifications",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Fast Delivery",
      description: "Next-day delivery with temperature-controlled packaging",
      color: "from-purple-500 to-pink-500"
    },
  ];

  const products = [
    {
      name: "Fresh Fish",
      image: "/products/fresh-fish.jpg",
      description: "Daily caught fish from local waters",
      featured: true
    },
    {
      name: "Shellfish",
      image: "/products/shellfish.jpg",
      description: "Premium oysters, clams, and mussels",
      featured: false
    },
    {
      name: "Smoked Fish",
      image: "/products/smoked-fish.jpg",
      description: "Traditionally smoked salmon and trout",
      featured: true
    },
    {
      name: "Frozen Seafood",
      image: "/products/frozen-seafood.jpg",
      description: "Flash-frozen at peak freshness",
      featured: false
    },
  ];

  const testimonials = [
    {
      name: "Fatima Ahmed",
      role: "Restaurant Owner",
      content: "The quality of MK Fish Company's products transformed our seafood menu. Our customers can't get enough!",
      rating: 5
    },
    {
      name: "Omar Hassan",
      role: "Home Chef",
      content: "Finally, restaurant-quality seafood delivered to my door. The freshness is unparalleled.",
      rating: 5
    },
    {
      name: "Aisha Malik",
      role: "Food Critic",
      content: "Sustainable sourcing and exceptional quality. This is how seafood should be done.",
      rating: 5
    },
  ];

  // Render star ratings
  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        className={`w-5 h-5 ${i < rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  // Render bubble animations
  const renderBubbles = () => {
    if (!mounted) return null;
    return bubbles.map((bubble, i) => (
      <div
        key={i}
        className="absolute rounded-full bg-white/10 animate-pulse"
        style={bubble}
      />
    ));
  };

  return (
    <>
          {/* Hero Section - OPTIMIZED FOR MOBILE */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-cyan-900/90"></div>
          <Image
            src="/hero/seafood-bg.jpg"
            alt="Fresh seafood selection"
            fill
            className="object-cover"
            priority
            quality={100}
          />
        </div>
        
        {/* Animated bubbles */}
        <div className="absolute inset-0 z-1">
          {renderBubbles()}
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white animate-fade-in pt-10 md:pt-0">
              {/* Tagline - Optimized for mobile */}
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600/80 to-cyan-600/80 px-4 py-3 rounded-full mb-8 shadow-lg">
                <Award className="w-5 h-5 md:w-6 md:h-6" />
                <span className="text-sm md:text-base font-bold whitespace-nowrap">
                  Premium Seafood Since 2022
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                Ocean&apos;s Finest
                <span className="block text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text mt-3">
                  Delivered Fresh
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl lg:text-2xl text-blue-100 mb-10 leading-relaxed max-w-2xl">
                Experience unparalleled quality with our sustainably sourced seafood, 
                delivered directly from our boats to your table.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12 md:mb-0">
                <Link
                  href="/products"
                  className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 shadow-lg"
                >
                  Explore Our Products
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl hover:bg-white/30 transition-all duration-300 shadow-lg"
                >
                  <Clock className="w-5 h-5 md:w-6 md:h-6 mr-3" />
                  Schedule Delivery
                </Link>
              </div>

              {/* Trust indicators - Larger on mobile */}
              <div className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-6">
                <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <Users className="w-6 h-6 md:w-7 md:h-7 text-blue-300" />
                  <div>
                    <div className="text-2xl md:text-3xl font-bold">5,000+</div>
                    <div className="text-sm md:text-base text-blue-200">Happy Customers</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <Truck className="w-6 h-6 md:w-7 md:h-7 text-blue-300" />
                  <div>
                    <div className="text-2xl md:text-3xl font-bold">24h</div>
                    <div className="text-sm md:text-base text-blue-200">Delivery Time</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                  <CheckCircle className="w-6 h-6 md:w-7 md:h-7 text-blue-300" />
                  <div>
                    <div className="text-2xl md:text-3xl font-bold">100%</div>
                    <div className="text-sm md:text-base text-blue-200">Quality Guarantee</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero image - Hidden on mobile */}
            <div className="relative hidden lg:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/hero/fresh-fish-display.jpg"
                    alt="Fresh fish display"
                    width={600}
                    height={600}
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-white font-semibold">Today&apos;s Special</div>
                        <div className="text-2xl font-bold text-white">Wild-Caught Salmon</div>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg font-bold">
                        $24.99/lb
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator - only on desktop */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">MK Fish</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re committed to delivering the highest quality seafood with transparency and care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Featured <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Products</span>
              </h2>
              <p className="text-xl text-gray-600">Hand-selected premium seafood</p>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center mt-4 md:mt-0 text-blue-600 font-semibold hover:text-blue-700"
            >
              View All Products
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className={`group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                  product.featured ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <div className="relative h-64 lg:h-80">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                    <p className="text-blue-100">{product.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Customers Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by chefs, restaurants, and Muslim people nationwide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex mb-6">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-gray-600 text-lg mb-8 italic">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-900"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Experience Premium Seafood?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Join thousands of satisfied customers who trust us for their seafood needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/order"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 rounded-xl hover:from-amber-500 hover:to-orange-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <Truck className="mr-3" />
                Order Now
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-10 py-5 text-lg font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                Get Custom Quote
                <ChevronRight className="ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-blue-200 text-sm">Customer Support</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="text-blue-200 text-sm">Satisfaction Guarantee</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">Free</div>
                <div className="text-blue-200 text-sm">Delivery Over $100</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">Same Day</div>
                <div className="text-blue-200 text-sm">Order Processing</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}