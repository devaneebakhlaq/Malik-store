import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag, Search, Menu, ChevronRight, Plus, Minus, X, SunMedium, MoonStar } from 'lucide-react';
import { PRODUCTS, type Product } from './types.ts';

type CartLine = {
  id: string;
  qty: number;
};

const brandList = [
  'Rolex',
  'Patek Philippe',
  'Audemars Piguet',
  'Vacheron Constantin',
  'A. Lange & Sohne',
  'Cartier',
  'Richard Mille',
];

const categoryCards = [
  {
    title: 'Swiss Icons',
    subtitle: 'Rolex, Patek, AP',
    image: PRODUCTS[0].image,
  },
  {
    title: 'Sport Elegance',
    subtitle: 'Steel Integrated Bracelets',
    image: PRODUCTS[3].image,
  },
  {
    title: 'Gold Collection',
    subtitle: 'Rare Precious Metal Cases',
    image: PRODUCTS[7].image,
  },
];

const frontRail = [...PRODUCTS.slice(0, 8), ...PRODUCTS.slice(0, 8)];

const parseMoney = (price: string) => Number(price.replaceAll(',', ''));
const USD_TO_PKR = 278;
const formatPkr = (usdAmount: number) => `PKR ${Math.round(usdAmount * USD_TO_PKR).toLocaleString('en-PK')}`;

export default function App() {
  const [activeBrand, setActiveBrand] = useState('All');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    const savedTheme = window.localStorage.getItem('malik-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('malik-theme', theme);
  }, [theme]);

  const featured = PRODUCTS;
  const featuredBrands = useMemo(() => Array.from(new Set(featured.map((item) => item.brand))), [featured]);
  const brandSections = useMemo(() => Array.from(new Set(PRODUCTS.map((item) => item.brand))), []);

  const visibleProducts = useMemo(() => {
    if (activeBrand === 'All') {
      return featured;
    }
    return featured.filter((item) => item.brand === activeBrand);
  }, [activeBrand, featured]);

  const cartItems = useMemo(() => {
    return cart
      .map((line) => {
        const product = PRODUCTS.find((entry) => entry.id === line.id);
        if (!product) {
          return null;
        }
        return {
          product,
          qty: line.qty,
          lineTotal: parseMoney(product.price) * line.qty,
        };
      })
      .filter(Boolean) as Array<{
      product: (typeof PRODUCTS)[number];
      qty: number;
      lineTotal: number;
    }>;
  }, [cart]);

  const subtotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.lineTotal, 0), [cartItems]);
  const cartCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.qty, 0), [cartItems]);

  const addToCart = (id: string) => {
    setCart((prev) => {
      const found = prev.find((line) => line.id === id);
      if (found) {
        return prev.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line));
      }
      return [...prev, { id, qty: 1 }];
    });
    setCartOpen(true);
  };

  const changeQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.flatMap((line) => {
        if (line.id !== id) {
          return [line];
        }
        const nextQty = line.qty + delta;
        if (nextQty <= 0) {
          return [];
        }
        return [{ ...line, qty: nextQty }];
      }),
    );
  };

  return (
    <div className="store-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand brand-dark" href="#">Malik Curated Watches</a>
          <div className="topbar-actions">
            <button
              className="icon-btn theme-toggle"
              onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <SunMedium size={18} /> : <MoonStar size={18} />}
            </button>
            <button className="icon-btn" aria-label="Search">
              <Search size={19} />
            </button>
            <button className="icon-btn cart-btn" onClick={() => setCartOpen(true)} aria-label="Open cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-banner" aria-label="Luxury watch hero banner">
          <div className="hero-banner-overlay"></div>
          <div className="hero-banner-content">
            <p className="hero-banner-kicker">Welcome To Malik Curated Watches</p>
            <h1>Your Trusted Luxury Watch Store</h1>
            <p>
              Malik Curated Watches is a premium online store for authentic luxury watches.
              We source iconic models from trusted partners, verify every timepiece, and provide
              concierge-level guidance so you can shop with total confidence.
            </p>
            <a href="#collections" className="cta-primary cta-dark">
              Discover Collection <ChevronRight size={18} />
            </a>
          </div>
        </section>

        <section className="brand-strip brand-strip-dark">
          {brandList.map((brand) => (
            <span key={brand}>{brand}</span>
          ))}
        </section>

        <section className="auto-scroll-showcase showcase-dark">
          <div className="section-head">
            <p className="kicker kicker-light">Trending Watches</p>
            <h2>Horizontal Scroll Showcase</h2>
          </div>
          <div className="rail-window rail-window-dark">
            <div className="rail-track">
              {frontRail.map((watch, index) => (
                <button
                  className="rail-card"
                  key={`${watch.id}-${index}`}
                  onClick={() => setSelectedProduct(watch)}
                >
                  <img src={watch.image} alt={watch.name} referrerPolicy="no-referrer" />
                  <div>
                    <p>{watch.brand}</p>
                    <h3>{watch.name}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="collections" id="collections">
          <div className="section-head">
            <p className="kicker kicker-light">Featured Segments</p>
            <h2>Browse by Collection</h2>
          </div>
          <div className="collection-grid">
            {categoryCards.map((card) => (
              <article className="collection-card" key={card.title}>
                <img src={card.image} alt={card.title} referrerPolicy="no-referrer" />
                <div className="collection-card-overlay">
                  <h3>{card.title}</h3>
                  <p>{card.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="inventory">
          <div className="section-head inventory-head">
            <div>
              <p className="kicker">In Stock</p>
              <h2>Latest Arrivals</h2>
            </div>
            <div className="brand-filters" role="tablist" aria-label="Filter by brand">
              <button
                className={activeBrand === 'All' ? 'active' : ''}
                aria-pressed={activeBrand === 'All'}
                onClick={() => setActiveBrand('All')}
              >
                <span className="brand-filter-label">All</span>
                {activeBrand === 'All' && <span className="brand-filter-mark">✓</span>}
              </button>
              {featuredBrands.map((brand) => (
                <button
                  key={brand}
                  className={activeBrand === brand ? 'active' : ''}
                  aria-pressed={activeBrand === brand}
                  onClick={() => setActiveBrand(brand)}
                >
                  <span className="brand-filter-label">{brand}</span>
                  {activeBrand === brand && <span className="brand-filter-mark">✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {visibleProducts.map((item) => (
              <article
                className="product-card"
                key={item.id}
                onClick={() => setSelectedProduct(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedProduct(item);
                  }
                }}
                aria-label={`View specifications for ${item.name}`}
              >
                <div className="product-image-wrap">
                  <div className="spec-badge">Specs</div>
                  <img src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                </div>
                <div className="product-body">
                  <p className="product-brand">{item.brand}</p>
                  <h3>{item.name}</h3>
                  <p className="product-spec">{item.spec}</p>
                  <div className="product-row">
                    <strong>{formatPkr(parseMoney(item.price))}</strong>
                    <div className="row-actions">
                      <button
                        className="add-btn"
                        onClick={(event) => {
                          event.stopPropagation();
                          addToCart(item.id);
                        }}
                      >
                        Add To Cart
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="brand-sections">
          <div className="section-head">
            <p className="kicker">Brand Sections</p>
            <h2>Explore Watches By Brand</h2>
          </div>
          <div className="brand-section-grid">
            {brandSections.map((brand) => {
              const watches = PRODUCTS.filter((item) => item.brand === brand);
              return (
                <article key={brand} className="brand-section-card">
                  <h3>{brand}</h3>
                  {watches.length === 0 && <p className="brand-empty">No {brand} models in stock yet.</p>}
                  {watches.length > 0 && (
                    <ul>
                      {watches.map((watch) => (
                        <li key={watch.id}>
                          <button onClick={() => setSelectedProduct(watch)}>
                            <span>{watch.name}</span>
                            <span>{formatPkr(parseMoney(watch.price))}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="trust-band">
          <div>
            <h3>100% Authentic Guarantee</h3>
            <p>Every watch is inspected and verified before dispatch.</p>
          </div>
          <div>
            <h3>Worldwide Shipping</h3>
            <p>Securely delivered by insured premium couriers.</p>
          </div>
          <div>
            <h3>Expert Support</h3>
            <p>Consult with specialists for sourcing and valuation.</p>
          </div>
        </section>
      </main>

      <footer className="store-footer">
        <div>
          <h4>Malik watch store</h4>
          <p>Premium Swiss and independent luxury watches.</p>
        </div>
        <div>
          <h5>Contact</h5>
          <p>Dubai, United Arab Emirates</p>
          <p>+971 00 000 0000</p>
        </div>
        <div>
          <h5>Policy</h5>
          <p>Authenticity Guarantee</p>
          <p>Shipping and Returns</p>
        </div>
      </footer>

      <aside className={`cart-drawer ${cartOpen ? 'open' : ''}`}>
        <div className="drawer-head">
          <h3>Your Cart</h3>
          <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close cart">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-lines">
          {cartItems.length === 0 && <p className="empty-cart">No watches added yet.</p>}
          {cartItems.map((line) => (
            <div className="drawer-line" key={line.product.id}>
              <img src={line.product.image} alt={line.product.name} referrerPolicy="no-referrer" />
              <div>
                <p className="line-name">{line.product.name}</p>
                <p className="line-price">{formatPkr(parseMoney(line.product.price))}</p>
                <div className="qty-controls">
                  <button onClick={() => changeQty(line.product.id, -1)} aria-label="Decrease quantity">
                    <Minus size={14} />
                  </button>
                  <span>{line.qty}</span>
                  <button onClick={() => changeQty(line.product.id, 1)} aria-label="Increase quantity">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="drawer-foot">
          <div className="subtotal-row">
            <span>Subtotal</span>
            <strong>{formatPkr(subtotal)}</strong>
          </div>
          <button className="checkout-btn">Proceed to Checkout</button>
        </div>
      </aside>
      {selectedProduct && (
        <div className="spec-modal-wrap" role="dialog" aria-modal="true" aria-label="Watch specifications">
          <button className="backdrop" onClick={() => setSelectedProduct(null)} aria-label="Close specifications overlay"></button>
          <div className="spec-modal">
            <div className="spec-modal-head">
              <div>
                <h3>{selectedProduct.name}</h3>
              </div>
              <button className="icon-btn" onClick={() => setSelectedProduct(null)} aria-label="Close specifications">
                <X size={16} />
              </button>
            </div>
            <div className="spec-list">
              <div>
                <span>Reference</span>
                <strong>{selectedProduct.spec}</strong>
              </div>
              <div>
                <span>Movement</span>
                <strong>{selectedProduct.movement}</strong>
              </div>
              <div>
                <span>Case</span>
                <strong>{selectedProduct.case}</strong>
              </div>
              <div>
                <span>Water Resistance</span>
                <strong>{selectedProduct.resistance}</strong>
              </div>
              <div>
                <span>Price</span>
                <strong>{formatPkr(parseMoney(selectedProduct.price))}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
      {cartOpen && <button className="backdrop" onClick={() => setCartOpen(false)} aria-label="Close cart overlay"></button>}
    </div>
  );
}
