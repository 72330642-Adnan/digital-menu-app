import React, { useState } from 'react';
import menuData from './data/menuData'; 
import Footer from './components/Footer';
import './App.css'; 

function App() {
  const [menuItems, setMenuItems] = useState(menuData);
  const [activeCategory, setActiveCategory] = useState('All');
  
  // 🛒 1. cart state(stores selected items)
  const [cart, setCart] = useState([]);

  // filter items by category
  const filterItems = (category) => {
    setActiveCategory(category);
    if (category === 'All') {
      setMenuItems(menuData);
      return;
    }
    const filtered = menuData.filter((item) => item.category === category);
    setMenuItems(filtered);
  };

  // ➕ 2. add item to cart
  const addToCart = (item) => {
    // convert price string tonumber for calculation
    const numericPrice = parseFloat(item.price.replace('$', ''));
    
    // check if item already exists in cart
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      //  if item exists increase quantity
      setCart(cart.map(cartItem => 
        cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
      ));
    } else {
      // if new item add to cart with quantity 1
      setCart([...cart, { ...item, numericPrice, quantity: 1 }]);
    }
  };

  // 🔄 3. update item quantity in cart
  const updateQuantity = (itemId, amount) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQty = item.quantity + amount;
        // remove item if quantity becomes zero
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean)); // remove null items from array
  };

  // 🧮 4. calculate total price of cart
  const totalAmount = cart.reduce((sum, item) => sum + (item.numericPrice * item.quantity), 0);

  return (
    <div className="menu-app-container py-5" dir="ltr">
      <div className="container-fluid px-lg-5">
        
        {/* Header Section*/}
        <header className="text-center mb-5">
          <h1 className="menu-main-title fw-bold">Grand Bistro & Lounge</h1>
          <p className="menu-sub-title text-muted">Order your favorite luxury dishes & premium hookahs</p>
          <div className="title-divider"></div>
        </header>
        
        {/*  Category Filter Bottons*/}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-5 filter-buttons-group">
          {['All', 'Food', 'Drinks', 'Desserts', 'Hookah'].map((cat) => (
            <button 
              key={cat}
              className={`btn ${activeCategory === cat ? 'btn-primary-custom' : 'btn-outline-custom'}`}
              onClick={() => filterItems(cat)}
            >
              {cat === 'All' ? 'All Menu' : cat}
            </button>
          ))}
        </div>

        {/* Main layout Grid*/}
        <div className="row g-4">
          
          {/* Menu items section*/}
          <div className="col-12 col-xl-8">
            <div className="row g-4">
              {menuItems.map((item) => (
                <div key={item.id} className="col-12 col-md-6">
                  <div className="card h-100 menu-card border-0">
                    <div className="card-image-wrapper">
                      <img src={item.image} className="card-img-top menu-item-img" alt={item.name} />
                    </div>
                    <div className="card-body d-flex flex-column p-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="card-title-custom fw-bold mb-0">{item.name}</h5>
                        <span className="badge price-badge">{item.price}</span>
                      </div>
                      <p className="card-text-custom line-clamp-2 mb-4">{item.description}</p>
                      
                      {/* add to cart button*/}
                      <button 
                        className="btn btn-add-to-cart w-100 mt-auto"
                        onClick={() => addToCart(item)}
                      >
                        Add to Order 🛒
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 🛒 cart sidebar section*/}
          <div className="col-12 col-xl-4">
            <div className="cart-sidebar p-4 sticky-top">
              <h3 className="cart-title fw-bold mb-4 d-flex justify-content-between align-items-center">
                <span>Your Order</span>
                <span className="badge bg-indigo-soft">{cart.length} items</span>
              </h3>
              
              {cart.length === 0 ? (
                <div className="text-center py-5 text-muted">
                  <div className="fs-1 mb-2">📥</div>
                  <p>Your basket is empty.<br/>Select items to start your order.</p>
                </div>
              ) : (
                <>
                  {/* cart items list*/}
                  <div className="cart-items-list mb-4">
                    {cart.map((item) => (
                      <div key={item.id} className="cart-item-row d-flex align-items-center justify-content-between py-3 border-bottom">
                        <div className="cart-item-info">
                          <h6 className="fw-bold mb-1 text-dark">{item.name}</h6>
                          <small className="text-muted">{item.price} x {item.quantity}</small>
                        </div>
                        {/* quantity control buttons +1  -1*/}
                        <div className="d-flex align-items-center gap-2">
                          <button className="btn btn-qty-minus" onClick={() => updateQuantity(item.id, -1)}>-</button>
                          <span className="fw-bold px-1">{item.quantity}</span>
                          <button className="btn btn-qty-plus" onClick={() => updateQuantity(item.id, 1)}>+</button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* total summary section */}
                  <div className="cart-summary-box p-3 rounded-3 mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="text-muted">Subtotal:</span>
                      <span className="fw-semibold">${totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="text-muted">VAT (Included):</span>
                      <span className="fw-semibold">$0.00</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center border-top pt-3">
                      <span className="fw-bold fs-5">Total Amount:</span>
                      <span className="fw-bold fs-5 text-indigo">${totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  <button className="btn btn-checkout w-100 py-3 fw-bold" onClick={() => alert('Order Sent Successfully! 🎉')}>
                    Confirm and Place Order ✨
                  </button>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
      <Footer/>
    </div>
  );
  }

export default App;