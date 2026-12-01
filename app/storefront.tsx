'use client';

import { useEffect, useMemo, useState } from 'react';
import './tienda.css';

type Product = { id: number; name: string; category: string; price: number; oldPrice?: number; mark: string; tone: string; detail: string; };
const products: Product[] = [
  { id: 1, name: 'Cuaderno Botánico', category: 'Papelería', price: 28000, oldPrice: 34000, mark: '✿', tone: 'sage', detail: 'Papel marfil · 120 páginas' },
  { id: 2, name: 'Termo Nevado', category: 'Accesorios', price: 52000, mark: '◒', tone: 'blue', detail: 'Acero inoxidable · 500 ml' },
  { id: 3, name: 'Bolso de mercado', category: 'Accesorios', price: 39000, mark: '▱', tone: 'clay', detail: 'Algodón reutilizable · hecho localmente' },
  { id: 4, name: 'Café de origen', category: 'Sabores', price: 46000, oldPrice: 51000, mark: '☕', tone: 'coffee', detail: 'Caldas · tueste medio · 340 g' },
  { id: 5, name: 'Set de postales', category: 'Papelería', price: 18000, mark: '▧', tone: 'pink', detail: 'Ilustraciones de la región · 6 unidades' },
  { id: 6, name: 'Vela Bosque', category: 'Hogar', price: 35000, mark: '♨', tone: 'cream', detail: 'Cera vegetal · aroma cedro y limón' },
];
const categories = ['Todo', 'Papelería', 'Accesorios', 'Sabores', 'Hogar'];
const money = (n: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

export default function Storefront() {
  const [category, setCategory] = useState('Todo');
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  useEffect(() => {
    if (!cartOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [cartOpen]);
  const visible = products.filter(p => category === 'Todo' || p.category === category);
  const entries = useMemo(() => products.filter(p => cart[p.id]).map(p => ({ ...p, qty: cart[p.id] })), [cart]);
  const count = entries.reduce((sum, item) => sum + item.qty, 0);
  const total = entries.reduce((sum, item) => sum + item.price * item.qty, 0);
  const change = (id: number, amount: number) => setCart(prev => { const next = { ...prev, [id]: (prev[id] ?? 0) + amount }; if (next[id] <= 0) delete next[id]; return next; });

  return <main className="shop">
    <div className="shop-notice">Envío gratis en Caldas por compras desde $120.000 <a href="/reglas">Conoce los detalles ↗</a></div>
    <header className="shop-nav"><a className="shop-logo" href="/">M<span>·</span>C <small>MERCADITO CALDAS</small></a><nav aria-label="Principal"><a href="#productos">Tienda</a><a href="/catalogo">Catálogo</a><a href="/sesiones">Proyecto Web 1</a></nav><button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={`Abrir carrito, ${count} productos`}>Bolsa <span>{count}</span></button></header>
    <section className="shop-hero"><div className="shop-hero-copy"><p className="shop-kicker">OBJETOS BONITOS · ORIGEN LOCAL</p><h1>Pequeños hallazgos,<br/><em>grandes días.</em></h1><p>Una selección de papelería, sabores y objetos cotidianos creados con cariño en nuestra región.</p><a className="shop-primary" href="#productos">Descubrir la tienda <span>↓</span></a></div><div className="shop-hero-art" aria-label="Selección de productos locales"><div className="hero-sun"/><div className="hero-product hero-cup">☕<small>ORIGEN</small></div><div className="hero-product hero-notebook">✿</div><div className="hero-product hero-bag">▱</div><span className="hero-caption">HECHO CERCA, HECHO BIEN.</span></div></section>
    <div className="shop-benefits"><div><b>✳</b><span><strong>Hecho local</strong><small>Apoyamos a creadores de la región</small></span></div><div><b>↗</b><span><strong>Envíos cuidadosos</strong><small>Empacamos cada pedido con cariño</small></span></div><div><b>♡</b><span><strong>Compra consciente</strong><small>Objetos para usar una y otra vez</small></span></div></div>
    <section id="productos" className="shop-products"><div className="shop-section-head"><div><p className="shop-kicker">LA SELECCIÓN DE LA CASA</p><h2>Favoritos para <em>hoy.</em></h2></div><a href="/catalogo">Ver catálogo completo ↗</a></div><div className="shop-filters" aria-label="Filtrar por categoría">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? 'active' : ''} aria-pressed={category === c}>{c}</button>)}</div>
      <div className="product-grid">{visible.map((p, i) => <article className="product-card" key={p.id}><div className={`product-art ${p.tone}`}><span className="product-mark">{p.mark}</span>{p.oldPrice && <span className="product-badge">Favorito</span>}<button className="quick-add" onClick={() => change(p.id, 1)} aria-label={`Añadir ${p.name} al carrito`}>+</button></div><div className="product-info"><div><p>{p.category}</p><h3>{p.name}</h3><small>{p.detail}</small></div><div className="product-price">{p.oldPrice && <del>{money(p.oldPrice)}</del>}<strong>{money(p.price)}</strong></div></div></article>)}</div>
    </section>
    <section className="shop-note"><div><p className="shop-kicker">UNA NOTA DE LA CASA</p><h2>Lo que compras<br/><em>tiene historia.</em></h2></div><p>Elegimos productos que vale la pena conservar: diseño cercano, materiales honestos y detalles que hacen más amable lo cotidiano.</p><a href="/reglas">Nuestra forma de comprar ↗</a></section>
    <footer className="shop-footer"><a className="shop-logo" href="/">M<span>·</span>C <small>MERCADITO CALDAS</small></a><p>Selección local · Proyecto académico Web 1</p><a href="/sesiones">Ver las sesiones del proyecto ↗</a></footer>
    {cartOpen && <div className="cart-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setCartOpen(false); }}><aside className="cart-drawer" aria-label="Carrito de compras"><div className="cart-head"><div><p className="shop-kicker">TU SELECCIÓN</p><h2>Tu bolsa <span>({count})</span></h2></div><button onClick={() => setCartOpen(false)} aria-label="Cerrar carrito">×</button></div>{entries.length ? <><div className="cart-items">{entries.map(item => <div className="cart-item" key={item.id}><div className={`cart-thumb ${item.tone}`}>{item.mark}</div><div className="cart-item-copy"><strong>{item.name}</strong><small>{money(item.price)}</small><div className="qty-control"><button onClick={() => change(item.id, -1)} aria-label={`Quitar una unidad de ${item.name}`}>−</button><span>{item.qty}</span><button onClick={() => change(item.id, 1)} aria-label={`Añadir una unidad de ${item.name}`}>+</button></div></div><b>{money(item.price * item.qty)}</b></div>)}</div><div className="cart-total"><span>Subtotal</span><strong>{money(total)}</strong></div><button className="shop-primary checkout" onClick={() => alert('¡Gracias! Este prototipo no procesa pagos reales.')}>Continuar compra <span>↗</span></button><p className="cart-disclaimer">Prototipo académico: no se realizan cobros ni pedidos reales.</p></> : <div className="cart-empty"><span>♧</span><h3>Tu bolsa está esperando</h3><p>Agrega algo bonito para empezar.</p><button className="shop-primary" onClick={() => setCartOpen(false)}>Volver a la tienda</button></div>}</aside></div>}
  </main>;
}
