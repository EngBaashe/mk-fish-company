'use client';

import { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import { 
  Fish, 
  ShoppingCart, 
  Star, 
  Filter, 
  Search, 
  Truck, 
  Shield, 
  Clock,
  Tag,
  Package,
  ChevronRight,
  Heart,
  CheckCircle,
  Scale,
  Thermometer,
  Award
} from 'lucide-react';

type Product = {
  id: number;
  name: string;
  category: 'fresh-fish' | 'shellfish' | 'frozen' | 'smoked' | 'specialty';
  description: string;
  price: number;
  pricePer: 'lb' | 'kg' | 'each';
  rating: number;
  featured: boolean;
  seasonal: boolean;
  sustainable: boolean;
  origin: string;
  availability: 'in-stock' | 'low-stock' | 'out-of-stock';
  image: string;
  benefits: string[];
  nutrition: {
    calories: number;
    protein: number;
    omega3: number;
  };
};

type Category = 'all' | 'fresh-fish' | 'shellfish' | 'frozen' | 'smoked' | 'specialty';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'rating' | 'name'>('name');
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products: Product[] = [
    {
      id: 1,
      name: "Wild-Caught Salmon",
      category: 'fresh-fish',
      description: "Premium Atlantic salmon, sustainably sourced from cold northern waters. Perfect for grilling, baking, or pan-searing.",
      price: 24.99,
      pricePer: 'lb',
      rating: 4.8,
      featured: true,
      seasonal: false,
      sustainable: true,
      origin: "Norway",
      availability: 'in-stock',
      image: "/products/salmon.jpg",
      benefits: ["High in Omega-3", "Excellent for grilling", "Sustainable sourcing"],
      nutrition: {
        calories: 208,
        protein: 22,
        omega3: 2.3
      }
    },
    {
      id: 2,
      name: "Argentinian Red Shrimp",
      category: 'shellfish',
      description: "Large, sweet shrimp from the cold waters of Argentina. Known for their distinctive red color and robust flavor.",
      price: 18.99,
      pricePer: 'lb',
      rating: 4.6,
      featured: true,
      seasonal: false,
      sustainable: true,
      origin: "Argentina",
      availability: 'in-stock',
      image: "/products/shrimp.jpg",
      benefits: ["Quick preparation", "Versatile cooking", "High protein"],
      nutrition: {
        calories: 99,
        protein: 24,
        omega3: 0.5
      }
    },
    {
      id: 3,
      name: "Mediterranean Octopus",
      category: 'specialty',
      description: "Tender Spanish octopus, expertly cleaned and prepared. Ideal for tapas, salads, or traditional Mediterranean dishes.",
      price: 29.99,
      pricePer: 'lb',
      rating: 4.7,
      featured: false,
      seasonal: true,
      sustainable: true,
      origin: "Spain",
      availability: 'low-stock',
      image: "/products/octopus.jpg",
      benefits: ["Low in fat", "Unique texture", "Traditional preparation"],
      nutrition: {
        calories: 82,
        protein: 15,
        omega3: 0.3
      }
    },
    {
      id: 4,
      name: "Maine Lobster Tails",
      category: 'shellfish',
      description: "Premium cold-water lobster tails from Maine. Sweet, tender meat perfect for special occasions.",
      price: 39.99,
      pricePer: 'each',
      rating: 4.9,
      featured: true,
      seasonal: false,
      sustainable: true,
      origin: "Maine, USA",
      availability: 'in-stock',
      image: "/products/lobster.jpg",
      benefits: ["Special occasion", "Sweet flavor", "Easy to prepare"],
      nutrition: {
        calories: 98,
        protein: 21,
        omega3: 0.5
      }
    },
    {
      id: 5,
      name: "Fresh Littleneck Clams",
      category: 'shellfish',
      description: "Sweet, briny clams harvested daily. Perfect for pasta, chowder, or steamed with white wine.",
      price: 12.99,
      pricePer: 'lb',
      rating: 4.5,
      featured: false,
      seasonal: false,
      sustainable: true,
      origin: "Washington, USA",
      availability: 'in-stock',
      image: "/products/clams.jpg",
      benefits: ["Quick cooking", "Versatile", "Source of iron"],
      nutrition: {
        calories: 148,
        protein: 26,
        omega3: 0.4
      }
    },
    {
      id: 6,
      name: "Ahi Tuna Steaks",
      category: 'fresh-fish',
      description: "Sushi-grade yellowfin tuna steaks. Deep red color with firm texture, perfect for searing or sashimi.",
      price: 32.99,
      pricePer: 'lb',
      rating: 4.8,
      featured: true,
      seasonal: false,
      sustainable: true,
      origin: "Hawaii, USA",
      availability: 'in-stock',
      image: "/products/tuna.jpg",
      benefits: ["Sushi-grade", "High in protein", "Quick cooking"],
      nutrition: {
        calories: 184,
        protein: 40,
        omega3: 0.2
      }
    },
    {
      id: 7,
      name: "Cold-Smoked Salmon",
      category: 'smoked',
      description: "Norwegian salmon cold-smoked over oak wood. Delicate flavor perfect for bagels, salads, or canapés.",
      price: 28.99,
      pricePer: 'lb',
      rating: 4.7,
      featured: false,
      seasonal: false,
      sustainable: true,
      origin: "Norway",
      availability: 'in-stock',
      image: "/products/smoked-salmon.jpg",
      benefits: ["Ready to eat", "Long shelf life", "Versatile"],
      nutrition: {
        calories: 117,
        protein: 18,
        omega3: 2.0
      }
    },
    {
      id: 8,
      name: "Scallops (U-10)",
      category: 'shellfish',
      description: "Large sea scallops, 10 or less per pound. Sweet, tender, and perfect for searing.",
      price: 26.99,
      pricePer: 'lb',
      rating: 4.6,
      featured: false,
      seasonal: false,
      sustainable: true,
      origin: "Massachusetts, USA",
      availability: 'in-stock',
      image: "/products/scallops.jpg",
      benefits: ["Quick searing", "Sweet flavor", "Restaurant quality"],
      nutrition: {
        calories: 111,
        protein: 23,
        omega3: 0.3
      }
    }
  ];

  const services = [
    {
      icon: <Package className="w-8 h-8" />,
      title: "Custom Orders",
      description: "Tailored seafood selections for restaurants, events, and special occasions",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Fast Delivery",
      description: "Next-day delivery with temperature-controlled packaging nationwide",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quality Guarantee",
      description: "100% satisfaction guarantee on all our products",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Wholesale Programs",
      description: "Bulk orders and custom pricing for restaurants and retailers",
      color: "from-purple-500 to-pink-500"
    },
  ];

  const categories = [
    { id: 'all', name: 'All Products', count: products.length },
    { id: 'fresh-fish', name: 'Fresh Fish', count: products.filter(p => p.category === 'fresh-fish').length },
    { id: 'shellfish', name: 'Shellfish', count: products.filter(p => p.category === 'shellfish').length },
    { id: 'smoked', name: 'Smoked', count: products.filter(p => p.category === 'smoked').length },
    { id: 'frozen', name: 'Frozen', count: products.filter(p => p.category === 'frozen').length },
    { id: 'specialty', name: 'Specialty Items', count: products.filter(p => p.category === 'specialty').length },
  ];

  const filteredProducts = products
    .filter(product => 
      (selectedCategory === 'all' || product.category === selectedCategory) &&
      (searchQuery === '' || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'rating': return b.rating - a.rating;
        default: return a.name.localeCompare(b.name);
      }
    });

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'in-stock': return 'text-green-600 bg-green-50';
      case 'low-stock': return 'text-amber-600 bg-amber-50';
      case 'out-of-stock': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getAvailabilityText = (availability: string) => {
    switch (availability) {
      case 'in-stock': return 'In Stock';
      case 'low-stock': return 'Low Stock';
      case 'out-of-stock': return 'Out of Stock';
      default: return 'Check Availability';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Premium
              <span className="block text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text">
                Seafood Selection
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Discover our curated collection of sustainably sourced, 
              highest quality seafood products from around the world.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mt-12">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Categories */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700 font-medium">Filter by:</span>
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id as Category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2">
              <span className="text-gray-700 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {selectedCategory === 'all' ? 'All Products' : 
               categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-gray-600">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🎣</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Product Image */}
                  <div className="relative h-48 bg-gradient-to-br from-blue-100 to-cyan-100">
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      {product.featured && (
                        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          Featured
                        </div>
                      )}
                      {product.sustainable && (
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          Sustainable
                        </div>
                      )}
                    </div>
                    <div className="absolute top-4 left-4">
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                      >
                        <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-center h-full">
                      <Fish className="w-16 h-16 text-blue-500/50" />
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getAvailabilityColor(product.availability)}`}>
                          <span className="w-2 h-2 rounded-full mr-1"></span>
                          {getAvailabilityText(product.availability)}
                        </span>
                      </div>
                      <div className="flex items-center">
                        {renderStars(product.rating)}
                        <span className="ml-1 text-sm text-gray-600">({product.rating})</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

                    {/* Origin */}
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <Tag className="w-4 h-4 mr-1" />
                      Origin: {product.origin}
                    </div>

                    {/* Benefits */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.benefits.slice(0, 2).map((benefit, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                          {benefit}
                        </span>
                      ))}
                    </div>

                    {/* Price & Action */}
                    <div className="flex justify-between items-center mt-6">
                      <div>
                        <div className="text-2xl font-bold text-gray-900">
                          ${product.price}
                          <span className="text-sm text-gray-500 ml-1">/{product.pricePer}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Thermometer className="w-3 h-3 mr-1" />
                          {product.category === 'frozen' ? 'Frozen' : 'Fresh'}
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-colors flex items-center">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </button>
                    </div>

                    {/* Quick View */}
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="w-full mt-4 py-2 text-center text-blue-600 hover:text-blue-700 text-sm font-medium hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Beyond products, we offer comprehensive seafood solutions for all your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center mt-6 text-blue-600 hover:text-blue-700 font-medium"
                >
                  Learn More
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-900 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need Custom Orders or Wholesale?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              We specialize in custom seafood solutions for restaurants, 
              hotels, and businesses. Get in touch for personalized service.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 rounded-xl hover:from-amber-500 hover:to-orange-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <Package className="mr-3" />
                Request Quote
                <ChevronRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Link>
              <a
                href="tel:+15551234567"
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                <Clock className="mr-3" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}