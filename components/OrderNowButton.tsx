'use client';

import { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  Truck, 
  Shield, 
  CreditCard, 
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  ChevronRight,
  Package,
  Gift,
  Tag,
  AlertCircle
} from 'lucide-react';

type Product = {
  id: number;
  name: string;
  price: number;
  pricePer: string;
  category: string;
  description: string;
  available: boolean;
  minOrder: number;
  maxOrder: number;
  image: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

type OrderStep = 'products' | 'details' | 'payment' | 'confirmation';

export default function OrderNowButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<OrderStep>('products');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderDetails, setOrderDetails] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    deliveryDate: '',
    deliveryTime: '',
    notes: '',
    paymentMethod: 'credit-card'
  });

  const products: Product[] = [
    {
      id: 1,
      name: "Wild-Caught Salmon Fillet",
      price: 24.99,
      pricePer: "lb",
      category: "Fresh Fish",
      description: "Premium Atlantic salmon, sustainably sourced",
      available: true,
      minOrder: 1,
      maxOrder: 10,
      image: "/products/salmon.jpg"
    },
    {
      id: 2,
      name: "Argentinian Red Shrimp",
      price: 18.99,
      pricePer: "lb",
      category: "Shellfish",
      description: "Large, sweet shrimp from Argentina",
      available: true,
      minOrder: 1,
      maxOrder: 20,
      image: "/products/shrimp.jpg"
    },
    {
      id: 3,
      name: "Maine Lobster Tails",
      price: 39.99,
      pricePer: "each",
      category: "Shellfish",
      description: "Premium cold-water lobster tails",
      available: true,
      minOrder: 1,
      maxOrder: 6,
      image: "/products/lobster.jpg"
    },
    {
      id: 4,
      name: "Fresh Littleneck Clams",
      price: 12.99,
      pricePer: "lb",
      category: "Shellfish",
      description: "Sweet, briny clams harvested daily",
      available: true,
      minOrder: 2,
      maxOrder: 15,
      image: "/products/clams.jpg"
    },
    {
      id: 5,
      name: "Ahi Tuna Steaks",
      price: 32.99,
      pricePer: "lb",
      category: "Fresh Fish",
      description: "Sushi-grade yellowfin tuna",
      available: true,
      minOrder: 1,
      maxOrder: 8,
      image: "/products/tuna.jpg"
    },
    {
      id: 6,
      name: "Cold-Smoked Salmon",
      price: 28.99,
      pricePer: "lb",
      category: "Smoked",
      description: "Norwegian salmon cold-smoked over oak",
      available: true,
      minOrder: 0.5,
      maxOrder: 5,
      image: "/products/smoked-salmon.jpg"
    }
  ];

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('mkfish_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem('mkfish_cart', JSON.stringify(cart));
    } else {
      localStorage.removeItem('mkfish_cart');
    }
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      if (existingItem) {
        if (existingItem.quantity < product.maxOrder) {
          return prev.map(item =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return prev;
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (newQuantity >= product.minOrder && newQuantity <= product.maxOrder) {
      setCart(prev =>
        prev.map(item =>
          item.product.id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    }
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const deliveryFee = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08; // 8% tax
    return subtotal + deliveryFee + tax;
  };

  const getDeliveryDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      dates.push({
        date: date.toISOString().split('T')[0],
        display: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        available: true
      });
    }
    return dates;
  };

  const deliveryTimes = [
    '9:00 AM - 11:00 AM',
    '11:00 AM - 1:00 PM',
    '1:00 PM - 3:00 PM',
    '3:00 PM - 5:00 PM',
    '5:00 PM - 7:00 PM'
  ];

  const handleOrderSubmit = async () => {
    // In a real app, this would send to your backend
    const orderData = {
      cart,
      orderDetails,
      subtotal: calculateSubtotal(),
      total: calculateTotal(),
      orderNumber: `MK${Date.now()}`,
      timestamp: new Date().toISOString()
    };

    console.log('Order submitted:', orderData);
    
    // Clear cart after successful order
    setCart([]);
    localStorage.removeItem('mkfish_cart');
    
    // Move to confirmation step
    setCurrentStep('confirmation');
  };

  const renderStepIndicator = () => {
    const steps = [
      { key: 'products', label: 'Select Products' },
      { key: 'details', label: 'Delivery Details' },
      { key: 'payment', label: 'Payment' },
      { key: 'confirmation', label: 'Confirmation' }
    ];

    return (
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, index) => (
          <div key={step.key} className="flex items-center">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center font-semibold
              ${currentStep === step.key ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' : 
                currentStep === 'confirmation' ? 'bg-green-500 text-white' :
                'bg-gray-200 text-gray-500'}
            `}>
              {currentStep === 'confirmation' ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                index + 1
              )}
            </div>
            <div className="ml-2">
              <div className={`text-sm font-medium ${currentStep === step.key ? 'text-blue-600' : 'text-gray-500'}`}>
                {step.label}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className={`w-12 h-0.5 mx-4 ${index < steps.indexOf(steps.find(s => s.key === currentStep)!) ? 'bg-blue-500' : 'bg-gray-300'}`} />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      {/* Order Now Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="group inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
      >
        <ShoppingCart className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
        Order Now
        {cart.length > 0 && (
          <span className="ml-2 px-2 py-1 bg-white text-blue-600 text-xs font-bold rounded-full">
            {cart.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
        )}
      </button>

      {/* Order Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Modal Content */}
          <div className="relative min-h-screen flex items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
              
              {/* Header */}
              <div className="sticky top-0 z-10 bg-white border-b px-8 py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {currentStep === 'confirmation' ? 'Order Confirmed!' : 'Order Fresh Seafood'}
                    </h2>
                    <p className="text-gray-600">
                      {currentStep === 'products' && 'Select your premium seafood'}
                      {currentStep === 'details' && 'Enter delivery details'}
                      {currentStep === 'payment' && 'Complete your payment'}
                      {currentStep === 'confirmation' && 'Your order is being prepared'}
                    </p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {renderStepIndicator()}
              </div>

              {/* Content */}
              <div className="p-8 overflow-y-auto max-h-[calc(90vh-180px)]">
                {currentStep === 'products' && (
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Product Selection */}
                    <div className="lg:col-span-2">
                      <h3 className="text-lg font-semibold text-gray-900 mb-6">Select Products</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        {products.map(product => {
                          const cartItem = cart.find(item => item.product.id === product.id);
                          const quantity = cartItem ? cartItem.quantity : 0;
                          
                          return (
                            <div
                              key={product.id}
                              className={`bg-white rounded-xl border-2 p-6 hover:shadow-lg transition-all ${
                                quantity > 0 ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                              }`}
                            >
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <h4 className="font-bold text-gray-900">{product.name}</h4>
                                  <p className="text-sm text-gray-600 mt-1">{product.description}</p>
                                  <div className="flex items-center mt-2 text-sm text-gray-500">
                                    <Tag className="w-4 h-4 mr-1" />
                                    {product.category}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-2xl font-bold text-gray-900">
                                    ${product.price}
                                    <span className="text-sm text-gray-500">/{product.pricePer}</span>
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">
                                    Min: {product.minOrder} {product.pricePer}
                                  </div>
                                </div>
                              </div>

                              {quantity > 0 ? (
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-3">
                                    <button
                                      onClick={() => updateQuantity(product.id, quantity - 1)}
                                      className="p-2 hover:bg-gray-100 rounded-lg"
                                      disabled={quantity <= product.minOrder}
                                    >
                                      <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="text-lg font-semibold">{quantity} {product.pricePer}</span>
                                    <button
                                      onClick={() => updateQuantity(product.id, quantity + 1)}
                                      className="p-2 hover:bg-gray-100 rounded-lg"
                                      disabled={quantity >= product.maxOrder}
                                    >
                                      <Plus className="w-4 h-4" />
                                    </button>
                                  </div>
                                  <button
                                    onClick={() => removeFromCart(product.id)}
                                    className="p-2 hover:bg-red-50 text-red-600 rounded-lg"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => addToCart(product)}
                                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-colors"
                                  disabled={!product.available}
                                >
                                  {product.available ? 'Add to Order' : 'Out of Stock'}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                      <div className="sticky top-8 bg-gray-50 rounded-xl p-6 border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-6">Order Summary</h3>
                        
                        {cart.length === 0 ? (
                          <div className="text-center py-8">
                            <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500">Your cart is empty</p>
                            <p className="text-sm text-gray-400 mt-2">Add products to get started</p>
                          </div>
                        ) : (
                          <>
                            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                              {cart.map(item => (
                                <div key={item.product.id} className="flex items-center justify-between">
                                  <div>
                                    <div className="font-medium text-gray-900">{item.product.name}</div>
                                    <div className="text-sm text-gray-500">
                                      {item.quantity} {item.product.pricePer} × ${item.product.price}
                                    </div>
                                  </div>
                                  <div className="font-semibold text-gray-900">
                                    ${(item.product.price * item.quantity).toFixed(2)}
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="space-y-3 border-t pt-6">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">${calculateSubtotal().toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Delivery</span>
                                <span className="font-medium">
                                  {calculateSubtotal() > 100 ? (
                                    <span className="text-green-600">FREE</span>
                                  ) : (
                                    `$${9.99}`
                                  )}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Tax (8%)</span>
                                <span className="font-medium">${(calculateSubtotal() * 0.08).toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between text-lg font-bold border-t pt-3">
                                <span>Total</span>
                                <span>${calculateTotal().toFixed(2)}</span>
                              </div>
                            </div>

                            <div className="mt-6 space-y-3">
                              <div className="flex items-center text-sm text-green-600">
                                <Gift className="w-4 h-4 mr-2" />
                                <span>Free delivery on orders over $100</span>
                              </div>
                              <div className="flex items-center text-sm text-blue-600">
                                <Shield className="w-4 h-4 mr-2" />
                                <span>Quality guarantee included</span>
                              </div>
                            </div>

                            <button
                              onClick={() => setCurrentStep('details')}
                              disabled={cart.length === 0}
                              className="w-full mt-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              Continue to Delivery
                              <ChevronRight className="inline ml-2 w-5 h-5" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 'details' && (
                  <div className="max-w-3xl mx-auto">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Delivery Information</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={orderDetails.name}
                          onChange={e => setOrderDetails({...orderDetails, name: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="John Smith"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={orderDetails.phone}
                          onChange={e => setOrderDetails({...orderDetails, phone: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="(555) 123-4567"
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={orderDetails.email}
                          onChange={e => setOrderDetails({...orderDetails, email: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="john@example.com"
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Delivery Address *
                        </label>
                        <div className="flex items-center mb-2">
                          <MapPin className="w-5 h-5 text-gray-400 mr-2" />
                          <input
                            type="text"
                            value={orderDetails.address}
                            onChange={e => setOrderDetails({...orderDetails, address: e.target.value})}
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="123 Main St, City, State, ZIP"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Delivery Date *
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {getDeliveryDates().map(date => (
                            <button
                              key={date.date}
                              type="button"
                              onClick={() => setOrderDetails({...orderDetails, deliveryDate: date.date})}
                              className={`p-3 text-sm rounded-lg border ${
                                orderDetails.deliveryDate === date.date
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-300 hover:border-gray-400'
                              }`}
                            >
                              <div className="font-medium">{date.display.split(' ')[0]}</div>
                              <div className="text-xs">{date.display.split(' ').slice(1).join(' ')}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Delivery Time *
                        </label>
                        <div className="space-y-2">
                          {deliveryTimes.map(time => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setOrderDetails({...orderDetails, deliveryTime: time})}
                              className={`w-full p-3 text-left rounded-lg border ${
                                orderDetails.deliveryTime === time
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-300 hover:border-gray-400'
                              }`}
                            >
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-2" />
                                {time}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mb-8">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Special Instructions
                      </label>
                      <textarea
                        value={orderDetails.notes}
                        onChange={e => setOrderDetails({...orderDetails, notes: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        rows={3}
                        placeholder="Delivery instructions, special requests, etc."
                      />
                    </div>

                    <div className="flex justify-between">
                      <button
                        onClick={() => setCurrentStep('products')}
                        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                      >
                        Back to Products
                      </button>
                      <button
                        onClick={() => setCurrentStep('payment')}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700"
                        disabled={!orderDetails.name || !orderDetails.email || !orderDetails.phone || !orderDetails.address}
                      >
                        Continue to Payment
                        <ChevronRight className="inline ml-2 w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}

                {currentStep === 'payment' && (
                  <div className="max-w-3xl mx-auto">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Payment Information</h3>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <div className="mb-6">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Payment Method *
                          </label>
                          <div className="space-y-3">
                            {['credit-card', 'paypal', 'apple-pay'].map(method => (
                              <button
                                key={method}
                                type="button"
                                onClick={() => setOrderDetails({...orderDetails, paymentMethod: method})}
                                className={`w-full p-4 rounded-lg border-2 flex items-center ${
                                  orderDetails.paymentMethod === method
                                    ? 'border-blue-500 bg-blue-50'
                                    : 'border-gray-300 hover:border-gray-400'
                                }`}
                              >
                                <div className="w-6 h-6 rounded-full border-2 border-gray-300 mr-4 flex items-center justify-center">
                                  {orderDetails.paymentMethod === method && (
                                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                                  )}
                                </div>
                                <div className="flex items-center">
                                  {method === 'credit-card' && <CreditCard className="w-5 h-5 mr-2" />}
                                  {method === 'paypal' && <div className="text-blue-600 font-bold mr-2">PayPal</div>}
                                  {method === 'apple-pay' && <div className="text-black font-semibold mr-2">Pay</div>}
                                  <span className="capitalize">{method.replace('-', ' ')}</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {orderDetails.paymentMethod === 'credit-card' && (
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Card Number
                              </label>
                              <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="1234 5678 9012 3456"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Expiry Date
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                  placeholder="MM/YY"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  CVC
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                  placeholder="123"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <div>
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                          <h4 className="font-semibold text-gray-900 mb-4">Order Summary</h4>
                          
                          <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Subtotal</span>
                              <span>${calculateSubtotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Delivery</span>
                              <span>{calculateSubtotal() > 100 ? 'FREE' : `$${9.99}`}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Tax</span>
                              <span>${(calculateSubtotal() * 0.08).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-bold border-t pt-3">
                              <span>Total</span>
                              <span>${calculateTotal().toFixed(2)}</span>
                            </div>
                          </div>

                          <div className="space-y-3 mb-6">
                            <div className="flex items-center text-sm text-gray-600">
                              <Truck className="w-4 h-4 mr-2" />
                              <span>Delivery to: {orderDetails.address.split(',')[0]}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Calendar className="w-4 h-4 mr-2" />
                              <span>{new Date(orderDetails.deliveryDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="w-4 h-4 mr-2" />
                              <span>{orderDetails.deliveryTime}</span>
                            </div>
                          </div>

                          <div className="flex items-center text-sm text-green-600 mb-4">
                            <CheckCircle className="w-5 h-5 mr-2" />
                            <span>Quality guarantee & freshness protection</span>
                          </div>

                          <button
                            onClick={handleOrderSubmit}
                            className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-colors"
                          >
                            Place Order - ${calculateTotal().toFixed(2)}
                          </button>

                          <p className="text-xs text-gray-500 text-center mt-4">
                            By placing your order, you agree to our Terms of Service
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 'confirmation' && (
                  <div className="max-w-2xl mx-auto text-center">
                    <div className="mb-8">
                      <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">Order Confirmed!</h3>
                      <p className="text-gray-600 mb-8">
                        Thank you for your order. We&apos;ve sent a confirmation email with all the details.
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6 mb-8">
                      <h4 className="font-semibold text-gray-900 mb-4">What&apos;s Next?</h4>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold mr-4">
                            1
                          </div>
                          <div className="text-left">
                            <div className="font-medium text-gray-900">Order Processing</div>
                            <div className="text-sm text-gray-600">We&apos;re preparing your seafood</div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold mr-4">
                            2
                          </div>
                          <div className="text-left">
                            <div className="font-medium text-gray-900">Quality Check</div>
                            <div className="text-sm text-gray-600">Freshness verification</div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold mr-4">
                            3
                          </div>
                          <div className="text-left">
                            <div className="font-medium text-gray-900">Delivery</div>
                            <div className="text-sm text-gray-600">On your scheduled time</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <button
                        onClick={() => {
                          setIsOpen(false);
                          setCurrentStep('products');
                        }}
                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700"
                      >
                        Continue Shopping
                      </button>
                      <button
                        onClick={() => {
                          // In a real app, this would download a PDF receipt
                          console.log('Download receipt');
                        }}
                        className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                      >
                        Download Receipt
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}