# links.nicolhetti.com

Linktree para amigos. SvelteKit + adapter-static (sitio 100 % estático). Cada perfil es **su propio mundo**:
una carpeta con su `profile.js` (datos) y su `+page.svelte` (HTML + CSS + animaciones, libre).

## Añadir un perfil

1. `cp -r templates/new-profile src/routes/tu-usuario`
2. Edita `src/routes/tu-usuario/profile.js` (nombre, avatar, links…).
3. `npm run dev` y abre `/tu-usuario`. Cuando te guste, commit + push.

Los iconos están en `static/images/icons/` (en `profile.js` pon el nombre sin `.svg`).
Si algo está mal (icono que no existe, URL sin `https://`, links repetidos…) el build falla con un mensaje claro
(`npm run check:profiles`). Para cambiar el look de tu mundo, edita el HTML y el `<style>` de tu `+page.svelte`:
los estilos son locales a esa página y no afectan a los demás.

Utilidades opcionales (en `src/lib/`):

- `use:world={profile}` en el elemento raíz: sonidos (`profile.sounds`) en todo lo que tenga `data-link` (o `data-sound`) y conteo de clics en `data-link`.
- `use:menu` en un `<nav>`: ↑/↓ mueven la selección (= foco) entre los `data-link`; el hover también selecciona.
- Ver `src/routes/nicolhetti` para un ejemplo con submenús.

## Índice `/amigos`

Página tipo créditos que lista automáticamente todas las carpetas con `profile.js`. No está enlazada desde ningún perfil;
para enlazarla, añade un link a `/amigos` donde quieras.

## Comandos

```
npm install
npm run dev            # desarrollo (valida los perfiles antes)
npm run build          # valida + genera build/
npm run preview        # probar el build
npm test               # tests del validador
```

## Cloudflare Pages

- Build command: `npm run build` · Output directory: `build`
- Node: lo fija `.node-version` (22).
- Analytics (opcional, solo producción), variables de entorno (antes `NEXT_PUBLIC_*`, ahora `VITE_*`):
  `VITE_UMAMI_WEBSITE_ID` (+ `VITE_UMAMI_SRC`), `VITE_PLAUSIBLE_DOMAIN` o `VITE_GA_MEASUREMENT_ID`.
