import Link from 'next/link';
export const metadata = { title: 'Catálogo · Mercadito Caldas' };
export const dynamic = 'force-dynamic';
const inventory = [
  { name: 'Cuaderno Botánico', category: 'Papelería', price: '$28.000', stock: 'Disponible' },
  { name: 'Termo Nevado', category: 'Accesorios', price: '$52.000', stock: 'Disponible' },
  { name: 'Bolso de mercado', category: 'Accesorios', price: '$39.000', stock: 'Últimas unidades' },
  { name: 'Café de origen', category: 'Sabores', price: '$46.000', stock: 'Disponible' },
];
export default function Catalog() { return <main className="content-page"><Link className="back-link" href="/">← Volver a la tienda</Link><p className="eyebrow">CATÁLOGO · DATOS RENDERIZADOS EN EL SERVIDOR</p><h1>La selección <em>completa.</em></h1><p className="intro">Inventario de muestra consultado al abrir la página. Actualizado: {new Date().toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })}</p><div className="catalog-table"><table><thead><tr><th>Producto</th><th>Categoría</th><th>Precio</th><th>Disponibilidad</th></tr></thead><tbody>{inventory.map(item => <tr key={item.name}><th scope="row">{item.name}</th><td>{item.category}</td><td>{item.price}</td><td>{item.stock}</td></tr>)}</tbody></table></div><p className="note">Inventario ficticio para demostración académica. No representa existencias reales.</p></main>; }
