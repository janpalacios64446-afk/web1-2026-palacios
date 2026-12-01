# Errores encontrados · sesión 11

## Diagnóstico inicial

Al ejecutar `npm run typecheck` (`tsc --noEmit`), TypeScript reportó **8 errores TS18047** en `src/trivia.ts`. Los selectores del DOM podían devolver `null` dentro de `render()`:

| Línea inicial | Elemento | Diagnóstico |
|---:|---|---|
| 34, 40 | `message` | posiblemente `null` |
| 35, 41, 44, 50 | `questionNode` | posiblemente `null` |
| 36–37 | `summary` | posiblemente `null` |

## Corrección y verificación

El chequeo agrupado no estrechaba los tipos dentro de `render()`. `requireElement<T>()` comprueba cada selector y devuelve el elemento validado; si falta en el HTML, lanza un error descriptivo al iniciar.

Después de aplicar la corrección, `npm run typecheck` finalizó sin errores.
