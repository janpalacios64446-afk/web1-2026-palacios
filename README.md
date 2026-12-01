# Mercadito Caldas · Proyecto integrador Web 1

- **Nombre:** Jan Poul Palacios Andrade
- **Código:** 64446
- **Correo:** jan,palacios64446@ucaldas.edu.co
- **GitHub:** [janpalacios64446-afk](https://github.com/janpalacios64446-afk)
- **Repositorio:** [web1-2026-palacios](https://github.com/janpalacios64446-afk/web1-2026-palacios)

Proyecto de tienda web de muestra con catálogo filtrable, bolsa de compras interactiva e información de compra. Reúne conceptos vistos entre las sesiones 1 y 14. Es un prototipo académico: no procesa pagos ni pedidos reales.

## Requisitos y ejecución

Instala **Node.js 24 LTS** (incluye npm). Se recomienda **Visual Studio Code** para editar y **GitHub Desktop** para publicar el proyecto.

En una terminal, abre esta carpeta y ejecuta:

```bash
npm install
npm run dev
```

Visita http://localhost:3000. Para revisar los tipos y generar una compilación:

```bash
npm run typecheck
npm run build
```

## Recorrido por sesiones

La página [/sesiones](http://localhost:3000/sesiones) tiene el índice y enlaza las prácticas. El proyecto integrador está en la portada y reúne escaparate, categorías, bolsa, catálogo del servidor e información estática de compra.

| Sesión | Tema aplicado o práctica |
|---:|---|
| 1–2 | HTTP, ficha de producto semántica y accesibilidad |
| 3–4 | Metadatos, SEO y estilos CSS |
| 5–6 | Grid, Flexbox y diseño adaptable |
| 7–8 | JavaScript, estado y eventos |
| 9 | Módulos y event loop |
| 10 | Promesas y consumo de API en la práctica |
| 11 | TypeScript y validación de datos |
| 12–13 | Componentes React, estado de la bolsa y efecto de teclado con limpieza al cerrar |
| 14 | Next.js: portada interactiva, políticas estáticas y catálogo dinámico |

## Estructura

- `app/`: tienda, catálogo, políticas e índice de sesiones.
- `public/practicas/`: ejercicios de las sesiones.
- `sesiones/sesion-11-typescript/`: fuentes del ejercicio TypeScript.
- `docs/sesiones-01-14.md`: bitácora del recorrido.

El catálogo usa productos e inventario ficticios.
