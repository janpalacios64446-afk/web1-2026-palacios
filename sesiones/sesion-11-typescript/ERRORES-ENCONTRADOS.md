# Errores encontrados · sesión 11

## Diagnóstico inicial real

Ejecutado por el estudiante en la carpeta del proyecto con `npm run typecheck` (TypeScript `tsc --noEmit`). Resultado: **8 errores TS18047** en `src/trivia.ts`. El compilador indicó que estos elementos podían ser `null` dentro de `render()`:

| Línea | Elemento | Diagnóstico |
|---:|---|---|
| 34 | `message` | posiblemente `null` |
| 35 | `questionNode` | posiblemente `null` |
| 36–37 | `summary` | posiblemente `null` |
| 40 | `message` | posiblemente `null` |
| 41, 44 y 50 | `questionNode` | posiblemente `null` |

El chequeo agrupado existente al iniciar el archivo no conservaba el estrechamiento de tipos dentro de la función `render`. La corrección usa `requireElement<T>()`, que valida cada selector y devuelve el elemento ya comprobado. Si falta un elemento del HTML, lanza un error descriptivo al iniciar, en lugar de permitir un fallo posterior durante la interacción.

La salida anterior registra los errores iniciales que compartió el estudiante. Después de aplicar la corrección, vuelve a ejecutar `npm run typecheck` desde la raíz del proyecto para confirmar el resultado actualizado.
