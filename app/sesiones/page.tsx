import Link from 'next/link';
export const metadata = { title: 'Sesiones 1–14 · Proyecto Web 1' };
const sessions = [
 ['01','HTTP y arquitectura web','Ficha de producto: estructura de petición y respuesta.','/practicas/ficha/index.html'],
 ['02','HTML semántico y accesibilidad','Contenido, formularios y navegación accesible.','/practicas/ficha/index.html'],
 ['03','SEO y metadatos','Metadatos de producto y presentación del catálogo.','/practicas/ficha/estilizada.html'],
 ['04','CSS y modelo de caja','Estilos y composición de la ficha.','/practicas/ficha/estilizada.html'],
 ['05','Flexbox y Grid','Distribución de productos en una cuadrícula.','/practicas/tablero/manual/index.html'],
 ['06','Diseño adaptable','Maquetación responsive y utilidades Tailwind.','/practicas/tablero/tailwind/index.html'],
 ['07','JavaScript moderno','Estado local y actualización predecible.','/practicas/memoria/index.html'],
 ['08','DOM y eventos','Interacción y eventos de usuario.','/practicas/memoria/index.html'],
 ['09','Módulos y event loop','Orden de tareas y módulos de JavaScript.','/practicas/event-loop.html'],
 ['10','Promesas y APIs REST','Carga asíncrona y estados de respuesta.','/practicas/trivia/index.html'],
 ['11','TypeScript','Tipos y validación de datos desconocidos.','/sesiones/sesion-11/index.html'],
 ['12','React: componentes y estado','Filtros y bolsa de compra del catálogo.','/#productos'],
 ['13','Hooks y ciclo de vida','useEffect cierra la bolsa con Escape y limpia el listener.','/#productos'],
 ['14','Next.js y renderizado','Inicio interactivo, políticas estáticas y catálogo dinámico.','/catalogo'],
];
export default function Sessions(){return <main className="content-page"><Link className="back-link" href="/">← Volver a Mercadito Caldas</Link><p className="eyebrow">PORTAFOLIO WEB 1 · RECORRIDO ACADÉMICO</p><h1>De la primera etiqueta<br/>a una <em>tienda web.</em></h1><p className="intro">Las sesiones muestran los conceptos y prácticas trabajados; el proyecto integrador los reúne en el escaparate y catálogo.</p><div className="session-list">{sessions.map(([n,title,desc,href])=><article key={n}><span>{n}</span><div><h2>{title}</h2><p>{desc}</p></div><Link href={href}>Abrir ↗</Link></article>)}</div></main>}
