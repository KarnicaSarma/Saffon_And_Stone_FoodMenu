import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock3, Leaf, Menu, ShoppingBag, Sprout, X } from 'lucide-react';

const products = [
  { id: 'garden-bowl', name: 'Harvest Garden Bowl', category: 'Bowls', price: 14, description: 'Farro, market vegetables, avocado and lemon herb dressing.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', badge: 'GREAT FOR SHARING' },
  { id: 'pasta', name: 'Sunday Tomato Pasta', category: 'Mains', price: 18, description: 'Slow tomato sauce, parmesan, basil and roasted vegetables.', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85' },
  { id: 'truffle-fries', name: 'Rosemary Truffle Fries', category: 'Sides', price: 8, description: 'Golden fries, rosemary salt, parmesan and truffle aioli.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85' },
  { id: 'chicken-sandwich', name: 'Garden Chicken Sandwich', category: 'Sandwiches', price: 16, description: 'Roasted chicken, greens, tomato and house herb mayo.', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85' },
  { id: 'green-bowl', name: 'Green Goddess Bowl', category: 'Bowls', price: 13, description: 'Greens, grains, cucumber, herbs and green goddess dressing.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85' },
  { id: 'salmon', name: 'Roasted Salmon', category: 'Mains', price: 21, description: 'Seasonal vegetables, bright herbs and citrus dressing.', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85' },
  { id: 'sweet-potato', name: 'Sweet Potato Crunch', category: 'Sides', price: 7, description: 'Crisp sweet potato, sea salt and smoked pepper sauce.', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85' },
  { id: 'meringue', name: 'Lemon Meringue', category: 'Sweets', price: 9, description: 'Bright lemon curd, toasted meringue and sweet cream.', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85' }
];

const categories = [
  { name: 'Bowls & greens', subtitle: 'Fresh from the garden', filter: 'Bowls', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85' },
  { name: 'Mains', subtitle: 'The good stuff', filter: 'Mains', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=85' },
  { name: 'On the side', subtitle: 'Little extra love', filter: 'Sides', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85' },
  { name: 'Something sweet', subtitle: 'Save a little room', filter: 'Sweets', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=85' }
];

function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}

function Logo({ onClick }) {
  return (
    <button className="brand" onClick={onClick} aria-label="Go to homepage">
      <span className="brand-mark">S<span>&amp;</span>S</span>
      <span>
        <strong>SAFFRON <b>&amp;</b> STONE</strong>
        <small>GOOD FOOD, GOOD MOOD</small>
      </span>
    </button>
  );
}

function Header({ route, cartCount, navigate }) {
  const [open, setOpen] = useState(false);
  const go = (next) => { setOpen(false); navigate(next); };
  return (
    <>
      <div className="announcement">✦ &nbsp; A little joy, delivered. Free delivery on orders over $35 &nbsp; ✦</div>
      <header className="header">
        <div className="header-inner">
          <Logo onClick={() => go('home')} />
          <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
            <button className={route === 'home' ? 'active' : ''} onClick={() => go('home')}>Home</button>
            <button className={route === 'menu' ? 'active' : ''} onClick={() => go('menu')}>Our menu</button>
            <button className={route === 'story' ? 'active' : ''} onClick={() => go('story')}>Our story</button>
          </nav>
          <button className="bag-button" onClick={() => go('cart')}>
            <ShoppingBag size={16} />
            <span>Your bag</span>
            <b>{cartCount}</b>
          </button>
        </div>
      </header>
    </>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Logo onClick={() => navigate('home')} />
          <p>Good food brings us together.<br />We just bring it to your door.</p>
        </div>
        <div>
          <h4>Find us</h4>
          <p>12 Garden Lane, Portland</p>
          <a href="mailto:hello@saffronandstone.co">hello@saffronandstone.co</a>
          <a href="tel:+15035550184">(503) 555-0184</a>
        </div>
        <div>
          <h4>Come hungry</h4>
          <p>Mon – Fri&nbsp; 11am – 9pm</p>
          <p>Sat – Sun&nbsp; 10am – 10pm</p>
          <em>Made with love, always.</em>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Saffron &amp; Stone</span>
        <span>Fresh ingredients. Good intentions.</span>
      </div>
    </footer>
  );
}

function Hero({ navigate }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A NEIGHBORHOOD KITCHEN</p>
          <h1>Good food.<br /><em>Good mood.</em></h1>
          <p className="hero-lede">Thoughtful, feel-good food made with the good stuff.<br />From our kitchen to wherever you are.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => navigate('menu')}>Explore the menu <ArrowRight size={15} /></button>
            <button className="text-link" onClick={() => navigate('story')}>A little about us</button>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=90" alt="Fresh grain bowl with seasonal vegetables" />
          <div className="good-stuff-badge">Made with<small>THE GOOD STUFF</small><span>✦</span></div>
        </div>
      </section>
      <div className="benefits">
        <span><Leaf size={15} /> Fresh, local ingredients</span>
        <span><Sprout size={15} /> Thoughtfully made</span>
        <span><Clock3 size={15} /> At your door in 30 mins</span>
      </div>
    </>
  );
}

function Categories({ navigate, setFilter }) {
  const choose = (filter) => { setFilter(filter); navigate('menu'); };
  return (
    <section className="categories section-shell" id="categories">
      <div className="section-heading-row">
        <div><p className="eyebrow">FIND YOUR KIND OF DELICIOUS</p><h2>What sounds good?</h2></div>
        <button className="text-link" onClick={() => choose('All')}>See everything</button>
      </div>
      <div className="category-grid">
        {categories.map((item) => (
          <button className="category-card" key={item.name} onClick={() => choose(item.filter)}>
            <img src={item.image} alt={item.name} />
            <span className="category-shade" />
            <span className="category-copy"><strong>{item.name}</strong><small>{item.subtitle} <ArrowRight size={11} /></small></span>
          </button>
        ))}
      </div>
    </section>
  );
}

function MenuSection({ filter, setFilter, addToCart }) {
  const visible = filter === 'All' ? products : products.filter((product) => product.category === filter);
  return (
    <section className="menu-section section-shell" id="menu">
      <div className="menu-heading">
        <div><p className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</p><h2>Made fresh, just for you.</h2></div>
        <p>Seasonal ingredients, familiar favorites, and a few lovely surprises.<br />Everything is made in our kitchen, every day.</p>
      </div>
      <div className="filters" role="group" aria-label="Menu filters">
        {['All', 'Bowls', 'Sandwiches', 'Sides', 'Mains', 'Sweets'].map((item) => (
          <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>
        ))}
      </div>
      <div className="product-grid">
        {visible.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image">
              {product.badge && <span>{product.badge}</span>}
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-bottom"><strong>{formatMoney(product.price)}</strong><button onClick={() => addToCart(product)}>Add to cart</button></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Story({ navigate }) {
  return (
    <section className="story section-shell" id="story">
      <div className="story-image-wrap">
        <img src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1100&q=85" alt="Cook preparing a meal in the Saffron & Stone kitchen" />
        <div className="story-badge">Good food<small>SINCE 2018</small><span>✦</span></div>
      </div>
      <div className="story-copy">
        <p className="eyebrow">FROM OUR KITCHEN, WITH LOVE</p>
        <h2>Food tastes better when it feels like home.</h2>
        <p>We started Saffron &amp; Stone with one simple idea: everyday food should be something to look forward to. So we cook from scratch, shop close to home, and put a little extra care into every plate.</p>
        <button className="text-link" onClick={() => navigate('menu')}>Come see what's cooking</button>
      </div>
    </section>
  );
}

function Cart({ cart, increment, decrement, remove, navigate }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal > 35 ? 0 : 3.5;
  const tax = 0;
  const total = subtotal + delivery + tax;
  return (
    <main className="cart-page">
      <div className="cart-shell">
        <div className="breadcrumb"><button onClick={() => navigate('home')}>Home</button><span>›</span><span>Your bag</span></div>
        <p className="eyebrow cart-eyebrow">A LITTLE SOMETHING GOOD</p>
        <h1>Your bag</h1>
        <p className="cart-subtitle">A good meal is just around the corner.</p>
        {cart.length === 0 ? (
          <div className="empty-cart"><ShoppingBag size={38} /><h2>Your bag is empty</h2><p>There is something lovely waiting on the menu.</p><button className="primary-button" onClick={() => navigate('menu')}>Keep browsing <ArrowRight size={15} /></button></div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item) => (
                <article className="cart-row" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-row-main">
                    <h3>{item.name}</h3>
                    <div className="cart-controls">
                      <span>{formatMoney(item.price)} each</span>
                      <div className="quantity">
                        <button aria-label={`Decrease ${item.name} quantity`} onClick={() => decrement(item.id)}>−</button>
                        <span>{item.quantity}</span>
                        <button aria-label={`Increase ${item.name} quantity`} onClick={() => increment(item.id)}>+</button>
                      </div>
                    </div>
                    <button className="remove-link" onClick={() => remove(item.id)}>Remove</button>
                  </div>
                  <strong>{formatMoney(item.price * item.quantity)}</strong>
                </article>
              ))}
              <button className="text-link cart-browse" onClick={() => navigate('menu')}><ArrowLeft size={14} /> Keep browsing</button>
            </div>
            <aside className="order-summary">
              <h2>Your order</h2>
              <dl><div><dt>Subtotal</dt><dd>{formatMoney(subtotal)}</dd></div><div><dt>Delivery</dt><dd>{delivery === 0 ? 'Free' : formatMoney(delivery)}</dd></div><div><dt>Tax</dt><dd>Included</dd></div></dl>
              <div className="summary-total"><span>Total</span><strong>{formatMoney(total)}</strong></div>
              <button className="checkout-button" onClick={() => navigate('checkout')}>Continue to checkout <ArrowRight size={15} /></button>
              <p>{subtotal > 35 ? 'Free delivery applied' : `Add ${formatMoney(35 - subtotal)} for free delivery`}</p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

function Checkout({ cart, navigate, clearCart }) {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [orderNumber, setOrderNumber] = useState('');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal > 35 ? 0 : 3.5;
  const total = subtotal + delivery;

  const submit = (event) => {
    event.preventDefault();
    if (submitted) return;
    const data = new FormData(event.currentTarget);
    const nextErrors = {};
    const name = data.get('name')?.trim();
    const email = data.get('email')?.trim();
    const phone = data.get('phone')?.trim();
    const address = data.get('address')?.trim();
    if (!name) nextErrors.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(email || '')) nextErrors.email = 'Enter a valid email address.';
    if (!/^[-+()\d\s]{7,}$/.test(phone || '')) nextErrors.phone = 'Enter a valid phone number.';
    if (!address) nextErrors.address = 'Please enter a delivery address.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setOrderNumber(`SS-${Date.now().toString().slice(-6)}`);
      setSubmitted(true);
      clearCart();
    }
  };

  if (submitted) return (
    <main className="checkout-page"><div className="checkout-success"><p className="eyebrow">ORDER CONFIRMED</p><h1>Thank you.</h1><p>Your demo order <strong>{orderNumber}</strong> has been received.</p><p>No real payment was processed.</p><button className="primary-button" onClick={() => navigate('home')}>Back to home <ArrowRight size={15} /></button></div></main>
  );

  return (
    <main className="checkout-page">
      <div className="checkout-shell">
        <div className="breadcrumb"><button onClick={() => navigate('home')}>Home</button><span>›</span><button onClick={() => navigate('cart')}>Your bag</button><span>›</span><span>Checkout</span></div>
        <h1>Checkout</h1>
        {cart.length === 0 ? <div className="empty-cart"><h2>No items to check out</h2><button className="primary-button" onClick={() => navigate('menu')}>Browse the menu</button></div> : (
          <form className="checkout-layout" onSubmit={submit} noValidate>
            <div className="checkout-form">
              <h2>Delivery details</h2>
              <label>Customer name<input name="name" autoComplete="name" />{errors.name && <small>{errors.name}</small>}</label>
              <label>Email address<input name="email" type="email" autoComplete="email" />{errors.email && <small>{errors.email}</small>}</label>
              <label>Phone number<input name="phone" type="tel" autoComplete="tel" />{errors.phone && <small>{errors.phone}</small>}</label>
              <label>Delivery address<textarea name="address" rows="3" autoComplete="street-address" />{errors.address && <small>{errors.address}</small>}</label>
              <fieldset><legend>Demo payment</legend><label className="radio-option"><input type="radio" name="payment" value="demo" defaultChecked /> Demo checkout - no charge</label></fieldset>
            </div>
            <aside className="order-summary"><h2>Order summary</h2>{cart.map((item) => <div className="checkout-item" key={item.id}><span>{item.quantity} × {item.name}</span><strong>{formatMoney(item.price * item.quantity)}</strong></div>)}<dl><div><dt>Subtotal</dt><dd>{formatMoney(subtotal)}</dd></div><div><dt>Delivery</dt><dd>{delivery === 0 ? 'Free' : formatMoney(delivery)}</dd></div></dl><div className="summary-total"><span>Total</span><strong>{formatMoney(total)}</strong></div><button className="checkout-button" type="submit">Place demo order <ArrowRight size={15} /></button></aside>
          </form>
        )}
      </div>
    </main>
  );
}

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash.replace('#', '') || 'home');
  const [filter, setFilter] = useState('All');
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('saffron-cart')) || []; } catch { return []; }
  });
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const handleHash = () => setRoute(window.location.hash.replace('#', '') || 'home');
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => { localStorage.setItem('saffron-cart', JSON.stringify(cart)); }, [cart]);

  const navigate = (next) => {
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...product, quantity: 1 }];
    });
    setToast(`${product.name} added to cart!`);
  };
  const increment = (id) => setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  const decrement = (id) => setCart((current) => current.flatMap((item) => item.id === id ? (item.quantity > 1 ? [{ ...item, quantity: item.quantity - 1 }] : []) : [item]));
  const remove = (id) => setCart((current) => current.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);


  return (
    <>
      {toast && <div className="cart-toast" role="status" aria-live="polite">{toast}</div>}
      <Header route={route} cartCount={cartCount} navigate={navigate} />
      {route === 'cart' && <Cart cart={cart} increment={increment} decrement={decrement} remove={remove} navigate={navigate} />}
      {route === 'checkout' && <Checkout cart={cart} navigate={navigate} clearCart={clearCart} />}
      {(route === 'home' || route === 'menu' || route === 'story') && (
        <main>
          {route === 'home' && <><Hero navigate={navigate} /><Categories navigate={navigate} setFilter={setFilter} /><MenuSection filter={filter} setFilter={setFilter} addToCart={addToCart} /><Story navigate={navigate} /></>}
          {route === 'menu' && <MenuSection filter={filter} setFilter={setFilter} addToCart={addToCart} />}
          {route === 'story' && <Story navigate={navigate} />}
        </main>
      )}
      <Footer navigate={navigate} />
    </>
  );
}
