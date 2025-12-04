// App.jsx
import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, ChevronRight } from 'lucide-react';

const Burger = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Classic Cheeseburger',
      description: 'Juicy beef patty with melted cheese, lettuce, tomato, and special sauce',
      price: 8.99,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      name: 'Bacon Deluxe Burger',
      description: 'Premium beef with crispy bacon, cheddar cheese, and BBQ sauce',
      price: 11.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      name: 'Veggie Supreme',
      description: 'Plant-based patty with avocado, grilled vegetables, and vegan mayo',
      price: 9.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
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
      name: 'Double Patty Burger',
      description: 'Two juicy patties with double cheese and special sauce',
      price: 13.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    };
    setCartItems([...cartItems, newItem]);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl md:text-4xl font-bold text-orange-900">
              Burger<span className="text-orange-600">Haven</span>
            </h1>
            <div className="relative">
              <ShoppingCart className="w-8 h-8 text-orange-600" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                  {getTotalItems()}
                </span>
              )}
            </div>
          </div>
          <p className="text-gray-600">Your delicious burger selection</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items Section */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Your Order</h2>
                <button 
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear Cart
                </button>
              </div>
              
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-500 mb-2">Your cart is empty</h3>
                  <p className="text-gray-400">Add some delicious burgers!</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex flex-col md:flex-row gap-4 p-4 border border-gray-100 rounded-xl hover:bg-amber-50 transition-colors">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full md:w-32 h-32 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                            <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200 transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-bold text-lg w-8 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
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
                <button 
                  onClick={addNewItem}
                  className="w-full mt-6 p-4 border-2 border-dashed border-amber-300 rounded-xl text-amber-600 hover:bg-amber-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Another Burger
                </button>
              )}
            </div>

            {/* Additional Burgers Suggestions */}
            {cartItems.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">You Might Also Like</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { name: 'Spicy Jalapeño', price: 10.99, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
                    { name: 'Truffle Mushroom', price: 14.99, image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w-400&q=80' },
                    { name: 'Chicken Burger', price: 9.99, image: 'https://images.unsplash.com/photo-1603064752734-4c48eff53d05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
                  ].map((burger, index) => (
                    <div key={index} className="border border-gray-100 rounded-lg p-3 hover:shadow-md transition-shadow">
                      <img src={burger.image} alt={burger.name} className="w-full h-32 object-cover rounded-md mb-3" />
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-semibold text-gray-800">{burger.name}</h4>
                          <p className="text-amber-600 font-bold">${burger.price.toFixed(2)}</p>
                        </div>
                        <button className="bg-amber-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-amber-600">
                          <Plus className="w-4 h-4" />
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
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({getTotalItems()} items)</span>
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
                  <div className="flex justify-between text-lg font-bold text-gray-800">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button 
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-4 px-6 rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-300 flex items-center justify-center gap-2 mb-4"
                disabled={cartItems.length === 0}
              >
                Proceed to Checkout
                <ChevronRight className="w-5 h-5" />
              </button>

              {cartItems.length > 0 && (
                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    Free delivery on orders over $25!
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    Your order will be ready in 20-30 minutes
                  </p>
                </div>
              )}

              {/* Promo Code */}
              <div className="mt-8 pt-6 border-t">
                <h4 className="font-semibold text-gray-700 mb-3">Have a promo code?</h4>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Enter code"
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors">
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                <div className="text-amber-600 font-bold mb-1">20-30 min</div>
                <div className="text-xs text-gray-600">Delivery Time</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                <div className="text-amber-600 font-bold mb-1">4.8 ★</div>
                <div className="text-xs text-gray-600">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Burger;