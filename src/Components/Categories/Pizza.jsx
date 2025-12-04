// App.jsx
import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, ChevronRight, Star, Clock, Shield, Pi } from 'lucide-react';

const Pizza = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Pepperoni Feast',
      description: 'Classic pepperoni with extra cheese and tomato sauce',
      price: 14.99,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      size: 'Large',
      crust: 'Thin'
    },
    {
      id: 2,
      name: 'Margherita',
      description: 'Fresh mozzarella, basil, and tomato sauce',
      price: 12.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      size: 'Medium',
      crust: 'Classic'
    },
    {
      id: 3,
      name: 'BBQ Chicken',
      description: 'Grilled chicken, red onions, BBQ sauce, and cilantro',
      price: 16.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      size: 'Large',
      crust: 'Pan'
    }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const getSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const deliveryFee = cartItems.length > 0 ? 3.99 : 0;
  const tax = getSubtotal() * 0.08;
  const total = getSubtotal() + deliveryFee + tax;

  const addNewItem = () => {
    const newItem = {
      id: Date.now(),
      name: 'Vegetarian Supreme',
      description: 'Bell peppers, mushrooms, olives, onions, and extra cheese',
      price: 15.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      size: 'Large',
      crust: 'Whole Wheat'
    };
    setCartItems([...cartItems, newItem]);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const pizzaSizes = ['Small', 'Medium', 'Large', 'Extra Large'];
  const crustTypes = ['Thin', 'Classic', 'Pan', 'Stuffed', 'Whole Wheat'];

  const updateSize = (id, newSize) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, size: newSize } : item
    ));
  };

  const updateCrust = (id, newCrust) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, crust: newCrust } : item
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">🍕</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-red-900">
                Pizza<span className="text-red-600">Palace</span>
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="font-semibold text-gray-700">4.8</span>
                <span className="text-gray-500 text-sm">(2.5k reviews)</span>
              </div>
              <div className="relative">
                <ShoppingCart className="w-8 h-8 text-red-600" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    {getTotalItems()}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>25-35 min delivery</span>
            </div>
            <span className="text-gray-300">•</span>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Contactless delivery</span>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items Section */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Your Pizza Order</h2>
                <div className="flex gap-3">
                  <button 
                    onClick={addNewItem}
                    className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Pizza
                  </button>
                  <button 
                    onClick={clearCart}
                    className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear All
                  </button>
                </div>
              </div>
              
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🍕</div>
                  <h3 className="text-xl font-semibold text-gray-500 mb-2">Your pizza cart is empty</h3>
                  <p className="text-gray-400 mb-6">Add some delicious pizzas!</p>
                  <button 
                    onClick={addNewItem}
                    className="bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-600 transition-colors"
                  >
                    Browse Pizzas
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex flex-col md:flex-row gap-4 p-4 border border-gray-100 rounded-xl hover:bg-red-50 transition-colors group">
                      <div className="relative">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full md:w-40 h-40 object-cover rounded-lg"
                        />
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                          {item.size}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                            <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        
                        {/* Size and Crust Selectors */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Size</label>
                            <div className="flex flex-wrap gap-2">
                              {pizzaSizes.map((size) => (
                                <button
                                  key={size}
                                  onClick={() => updateSize(item.id, size)}
                                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                                    item.size === size
                                      ? 'bg-red-500 text-white'
                                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                                >
                                  {size}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Crust</label>
                            <div className="flex flex-wrap gap-2">
                              {crustTypes.map((crust) => (
                                <button
                                  key={crust}
                                  onClick={() => updateCrust(item.id, crust)}
                                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                                    item.crust === crust
                                      ? 'bg-red-500 text-white'
                                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                                >
                                  {crust}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 bg-red-50 rounded-full p-1">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 rounded-full bg-white text-red-700 flex items-center justify-center hover:bg-red-100 transition-colors shadow-sm"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="font-bold text-lg w-8 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-full bg-white text-red-700 flex items-center justify-center hover:bg-red-100 transition-colors shadow-sm"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="text-sm text-gray-500">
                              <div className="flex items-center gap-2">
                                <span>Size: <span className="font-medium">{item.size}</span></span>
                                <span className="text-gray-300">•</span>
                                <span>Crust: <span className="font-medium">{item.crust}</span></span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-lg text-gray-800">
                              ${(item.price * item.quantity).toFixed(2)}
                            </div>
                            <div className="text-sm text-gray-500">${item.price.toFixed(2)} each</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {cartItems.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Add Extras</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { name: 'Garlic Bread', price: 4.99, emoji: '🍞' },
                      { name: 'Cheesy Dip', price: 2.99, emoji: '🧀' },
                      { name: 'Soft Drink', price: 2.49, emoji: '🥤' },
                      { name: 'Chocolate Brownie', price: 5.99, emoji: '🍫' }
                    ].map((extra, index) => (
                      <button
                        key={index}
                        className="border border-gray-200 rounded-xl p-3 hover:border-red-300 hover:bg-red-50 transition-colors text-left group"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-2xl">{extra.emoji}</span>
                          <Plus className="w-4 h-4 text-gray-400 group-hover:text-red-500" />
                        </div>
                        <div className="text-sm font-medium text-gray-800">{extra.name}</div>
                        <div className="text-sm text-red-600 font-bold">${extra.price.toFixed(2)}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Featured Pizzas */}
            {cartItems.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Featured Pizzas</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { 
                      name: 'Hawaiian Paradise', 
                      price: 15.99, 
                      rating: 4.8,
                      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                      tags: ['Sweet', 'Ham', 'Pineapple']
                    },
                    { 
                      name: 'Meat Lovers', 
                      price: 18.99, 
                      rating: 4.9,
                      image: 'https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                      tags: ['Spicy', 'Meat', 'Cheese']
                    },
                    { 
                      name: 'Truffle Mushroom', 
                      price: 17.99, 
                      rating: 4.7,
                      image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                      tags: ['Gourmet', 'Truffle', 'Mushroom']
                    }
                  ].map((pizza, index) => (
                    <div key={index} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
                      <div className="relative">
                        <img src={pizza.image} alt={pizza.name} className="w-full h-48 object-cover" />
                        <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                          ${pizza.price.toFixed(2)}
                        </div>
                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          <span className="text-sm font-bold">{pizza.rating}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-gray-800 text-lg mb-2">{pizza.name}</h4>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {pizza.tags.map((tag, tagIndex) => (
                            <span key={tagIndex} className="bg-red-50 text-red-700 text-xs px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <button className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-medium py-2.5 rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 flex items-center justify-center gap-2">
                          <Plus className="w-4 h-4" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Section */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Order Summary</h2>
                  <p className="text-gray-500 text-sm">{getTotalItems()} items in cart</p>
                </div>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${getSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl font-bold text-gray-800">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Special Instructions */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Instructions
                </label>
                <textarea 
                  placeholder="Any special requests or dietary requirements?"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                  rows="3"
                />
              </div>

              <button 
                className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold py-4 px-6 rounded-xl hover:from-red-600 hover:to-orange-600 transition-all duration-300 flex items-center justify-center gap-2 mb-4 shadow-lg hover:shadow-xl"
                disabled={cartItems.length === 0}
              >
                {cartItems.length === 0 ? 'Add Items to Order' : 'Place Order'}
                <ChevronRight className="w-5 h-5" />
              </button>

              {cartItems.length > 0 && (
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-2">
                    <span className="font-bold text-green-600">FREE DELIVERY</span> on orders over $30!
                  </p>
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>Estimated delivery: 25-35 minutes</span>
                  </div>
                </div>
              )}

              {/* Promo Code */}
              <div className="mt-8 pt-6 border-t">
                <h4 className="font-semibold text-gray-700 mb-3">Apply Promo Code</h4>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Enter code"
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <button className="bg-gray-800 text-white px-5 py-3 rounded-lg hover:bg-gray-900 transition-colors font-medium">
                    Apply
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button className="text-left p-2 bg-red-50 rounded-lg border border-red-100 hover:border-red-300 transition-colors">
                    <div className="text-xs text-gray-500">Use code</div>
                    <div className="font-medium text-red-700">PIZZA20</div>
                  </button>
                  <button className="text-left p-2 bg-red-50 rounded-lg border border-red-100 hover:border-red-300 transition-colors">
                    <div className="text-xs text-gray-500">Use code</div>
                    <div className="font-medium text-red-700">WEEKEND25</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-gradient-to-br from-red-500 to-orange-500 text-white p-4 rounded-xl shadow-sm">
                <div className="text-lg font-bold mb-1">30 min</div>
                <div className="text-xs opacity-90">Delivery Guarantee</div>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-yellow-500 text-white p-4 rounded-xl shadow-sm">
                <div className="text-lg font-bold mb-1">Hot & Fresh</div>
                <div className="text-xs opacity-90">Quality Promise</div>
              </div>
            </div>

            {/* Pizza Stats */}
            <div className="bg-white rounded-xl p-4 mt-4 shadow-sm">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-1">
                  {getTotalItems()}
                </div>
                <div className="text-sm text-gray-600">Pizzas in your cart</div>
                <div className="text-xs text-gray-400 mt-2">
                  That's {getTotalItems() * 8} slices! 🍕
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>© 2024 PizzaPalace. All pizzas are made with ❤️ and fresh ingredients.</p>
          <p className="mt-1">Free delivery on first order • 24/7 Customer Support</p>
        </footer>
      </div>
    </div>
  );
};

export default Pizza;