// App.jsx
import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, ChevronRight, Star, Clock, Shield, Flame, Leaf, ChefHat } from 'lucide-react';

const Rice = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Hyderabadi Biryani',
      description: 'Aromatic basmati rice with tender chicken, herbs, and spices',
      price: 12.99,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Non-Veg',
      spiceLevel: 'Medium',
      serving: '2 Persons'
    },
    {
      id: 2,
      name: 'Vegetable Pulao',
      description: 'Fragrant rice cooked with mixed vegetables and mild spices',
      price: 9.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Vegetarian',
      spiceLevel: 'Mild',
      serving: '1 Person'
    },
    {
      id: 3,
      name: 'Lemon Rice',
      description: 'Tangy rice tempered with mustard seeds, curry leaves, and lemon',
      price: 8.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1563379091339-03246963d9d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Vegetarian',
      spiceLevel: 'Low',
      serving: '1 Person'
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

  const deliveryFee = cartItems.length > 0 ? 2.99 : 0;
  const tax = getSubtotal() * 0.08;
  const total = getSubtotal() + deliveryFee + tax;

  const addNewItem = () => {
    const newItem = {
      id: Date.now(),
      name: 'Egg Fried Rice',
      description: 'Stir-fried rice with eggs, vegetables, and soy sauce',
      price: 10.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Non-Veg',
      spiceLevel: 'Low',
      serving: '1 Person'
    };
    setCartItems([...cartItems, newItem]);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const riceTypes = ['Vegetarian', 'Non-Veg', 'Vegan', 'Egg'];
  const spiceLevels = ['Low', 'Mild', 'Medium', 'Hot', 'Extra Hot'];
  const servingSizes = ['1 Person', '2 Persons', '3-4 Persons', '5+ Persons'];

  const updateType = (id, newType) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, type: newType } : item
    ));
  };

  const updateSpiceLevel = (id, newSpice) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, spiceLevel: newSpice } : item
    ));
  };

  const updateServing = (id, newServing) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, serving: newServing } : item
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">🍚</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-amber-900">
                Rice<span className="text-amber-600">Delight</span>
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="font-semibold text-gray-700">4.7</span>
                <span className="text-gray-500 text-sm">(1.8k reviews)</span>
              </div>
              <div className="relative">
                <ShoppingCart className="w-8 h-8 text-amber-600" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    {getTotalItems()}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>20-30 min delivery</span>
            </div>
            <span className="text-gray-300">•</span>
            <div className="flex items-center gap-2">
              <ChefHat className="w-4 h-4" />
              <span>Expert chefs</span>
            </div>
            <span className="text-gray-300">•</span>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Hygienic packaging</span>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items Section */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Your Rice Order</h2>
                <div className="flex gap-3">
                  <button 
                    onClick={addNewItem}
                    className="bg-amber-50 text-amber-600 hover:bg-amber-100 px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Rice Dish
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
                  <div className="text-6xl mb-4">🍚</div>
                  <h3 className="text-xl font-semibold text-gray-500 mb-2">Your rice cart is empty</h3>
                  <p className="text-gray-400 mb-6">Add some delicious rice dishes!</p>
                  <button 
                    onClick={addNewItem}
                    className="bg-amber-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-600 transition-colors"
                  >
                    Browse Rice Dishes
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex flex-col md:flex-row gap-4 p-4 border border-gray-100 rounded-xl hover:bg-amber-50 transition-colors group">
                      <div className="relative md:w-1/3">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-48 md:h-40 object-cover rounded-lg"
                        />
                        <div className="absolute top-2 left-2 bg-amber-500 text-white px-2 py-1 rounded text-xs font-bold">
                          {item.type}
                        </div>
                        <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                          <Flame className="w-3 h-3" />
                          {item.spiceLevel}
                        </div>
                      </div>
                      <div className="flex-1 md:w-2/3">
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
                        
                        {/* Customization Selectors */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Type</label>
                            <div className="flex flex-wrap gap-2">
                              {riceTypes.map((type) => (
                                <button
                                  key={type}
                                  onClick={() => updateType(item.id, type)}
                                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                                    item.type === type
                                      ? type === 'Vegetarian' || type === 'Vegan'
                                        ? 'bg-green-500 text-white'
                                        : 'bg-amber-500 text-white'
                                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                                >
                                  {type === 'Vegetarian' && <Leaf className="w-3 h-3 inline mr-1" />}
                                  {type}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Spice Level</label>
                            <div className="flex flex-wrap gap-2">
                              {spiceLevels.map((spice) => (
                                <button
                                  key={spice}
                                  onClick={() => updateSpiceLevel(item.id, spice)}
                                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors flex items-center gap-1 ${
                                    item.spiceLevel === spice
                                      ? spice === 'Hot' || spice === 'Extra Hot'
                                        ? 'bg-red-500 text-white'
                                        : 'bg-amber-500 text-white'
                                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                                >
                                  {spice === 'Hot' || spice === 'Extra Hot' ? (
                                    <Flame className="w-3 h-3" />
                                  ) : null}
                                  {spice}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Serving Size</label>
                            <div className="flex flex-wrap gap-2">
                              {servingSizes.map((serving) => (
                                <button
                                  key={serving}
                                  onClick={() => updateServing(item.id, serving)}
                                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                                    item.serving === serving
                                      ? 'bg-amber-500 text-white'
                                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                  }`}
                                >
                                  {serving}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 bg-amber-50 rounded-full p-1">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 rounded-full bg-white text-amber-700 flex items-center justify-center hover:bg-amber-100 transition-colors shadow-sm"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="font-bold text-lg w-8 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-full bg-white text-amber-700 flex items-center justify-center hover:bg-amber-100 transition-colors shadow-sm"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="text-sm text-gray-500">
                              <div className="flex items-center gap-2">
                                <span>Serves: <span className="font-medium">{item.serving}</span></span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-lg text-gray-800">
                              ${(item.price * item.quantity).toFixed(2)}
                            </div>
                            <div className="text-sm text-gray-500">${item.price.toFixed(2)} per serving</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {cartItems.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Add Sides & Accompaniments</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { name: 'Raita', price: 2.99, emoji: '🥛', type: 'Side' },
                      { name: 'Papad', price: 1.99, emoji: '🫓', type: 'Starter' },
                      { name: 'Pickle', price: 1.49, emoji: '🥒', type: 'Condiment' },
                      { name: 'Salad', price: 3.99, emoji: '🥗', type: 'Healthy' }
                    ].map((side, index) => (
                      <button
                        key={index}
                        className="border border-gray-200 rounded-xl p-3 hover:border-amber-300 hover:bg-amber-50 transition-colors text-left group"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-2xl">{side.emoji}</span>
                          <Plus className="w-4 h-4 text-gray-400 group-hover:text-amber-500" />
                        </div>
                        <div className="text-xs text-amber-600 font-medium mb-1">{side.type}</div>
                        <div className="text-sm font-medium text-gray-800">{side.name}</div>
                        <div className="text-sm text-amber-600 font-bold">${side.price.toFixed(2)}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Popular Rice Dishes */}
            {cartItems.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Popular Rice Dishes</h3>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 text-sm bg-amber-100 text-amber-700 rounded-lg font-medium">
                      All
                    </button>
                    <button className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">
                      Vegetarian
                    </button>
                    <button className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">
                      Non-Veg
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { 
                      name: 'Jeera Rice', 
                      price: 7.99, 
                      rating: 4.5,
                      image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                      type: 'Vegetarian',
                      spice: 'Mild',
                      time: '15 min'
                    },
                    { 
                      name: 'Chicken Fried Rice', 
                      price: 11.99, 
                      rating: 4.8,
                      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                      type: 'Non-Veg',
                      spice: 'Medium',
                      time: '20 min'
                    },
                    { 
                      name: 'Coconut Rice', 
                      price: 9.99, 
                      rating: 4.6,
                      image: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                      type: 'Vegetarian',
                      spice: 'Low',
                      time: '25 min'
                    }
                  ].map((rice, index) => (
                    <div key={index} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
                      <div className="relative">
                        <img src={rice.image} alt={rice.name} className="w-full h-48 object-cover" />
                        <div className="absolute top-3 right-3 bg-amber-500 text-white px-2 py-1 rounded text-sm font-bold">
                          ${rice.price.toFixed(2)}
                        </div>
                        <div className="absolute bottom-3 left-3">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            rice.type === 'Vegetarian' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                          }`}>
                            {rice.type}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-gray-800 text-lg">{rice.name}</h4>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-bold">{rice.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <Flame className="w-3 h-3" />
                            <span>{rice.spice}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{rice.time}</span>
                          </div>
                        </div>
                        <button className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white font-medium py-2.5 rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 flex items-center justify-center gap-2">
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
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Order Summary</h2>
                  <p className="text-gray-500 text-sm">{getTotalItems()} rice dishes</p>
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
                  placeholder="Any dietary preferences or special requests?"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  rows="3"
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Less oil</span>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Extra spicy</span>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">No onions</span>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Separate gravy</span>
                </div>
              </div>

              <button 
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white font-bold py-4 px-6 rounded-xl hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 flex items-center justify-center gap-2 mb-4 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={cartItems.length === 0}
              >
                {cartItems.length === 0 ? 'Add Rice Dishes' : 'Place Order'}
                <ChevronRight className="w-5 h-5" />
              </button>

              {cartItems.length > 0 && (
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-2">
                    <span className="font-bold text-green-600">FREE DELIVERY</span> on orders over $25!
                  </p>
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>Estimated delivery: 20-30 minutes</span>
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
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                  <button className="bg-gray-800 text-white px-5 py-3 rounded-lg hover:bg-gray-900 transition-colors font-medium">
                    Apply
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button className="text-left p-2 bg-amber-50 rounded-lg border border-amber-100 hover:border-amber-300 transition-colors">
                    <div className="text-xs text-gray-500">Use code</div>
                    <div className="font-medium text-amber-700">RICE15</div>
                  </button>
                  <button className="text-left p-2 bg-amber-50 rounded-lg border border-amber-100 hover:border-amber-300 transition-colors">
                    <div className="text-xs text-gray-500">Use code</div>
                    <div className="font-medium text-amber-700">FIRST10</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-gradient-to-br from-amber-500 to-yellow-500 text-white p-4 rounded-xl shadow-sm">
                <div className="text-lg font-bold mb-1">Fresh</div>
                <div className="text-xs opacity-90">Daily Prepared</div>
              </div>
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white p-4 rounded-xl shadow-sm">
                <div className="text-lg font-bold mb-1">Healthy</div>
                <div className="text-xs opacity-90">Quality Ingredients</div>
              </div>
            </div>

            {/* Order Stats */}
            <div className="bg-white rounded-xl p-4 mt-4 shadow-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600 mb-1">
                    {cartItems.length}
                  </div>
                  <div className="text-sm text-gray-600">Rice Varieties</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {cartItems.filter(item => item.type === 'Vegetarian' || item.type === 'Vegan').length}
                  </div>
                  <div className="text-sm text-gray-600">Veg Options</div>
                </div>
              </div>
              <div className="mt-4 text-center text-xs text-gray-400">
                Total servings: {getTotalItems()} • Perfectly cooked rice every time!
              </div>
            </div>

            {/* Rice Facts */}
            <div className="bg-amber-50 rounded-xl p-4 mt-4 border border-amber-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-600">🍚</span>
                </div>
                <div className="font-medium text-amber-800">Did you know?</div>
              </div>
              <p className="text-sm text-amber-700">
                Our rice is sourced from premium farms and cooked with traditional methods for authentic taste.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>© 2024 RiceDelight. Every grain of rice is cooked with perfection and care.</p>
          <p className="mt-1">Fresh ingredients • Expert chefs • 100% Satisfaction</p>
        </footer>
      </div>
    </div>
  );
};

export default Rice;