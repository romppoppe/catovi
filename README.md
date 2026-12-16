# Constructora CATOVI — catovi.com

Sitio web en React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion, con backend PHP mínimo para el formulario de contacto.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173 (el formulario mostrará el respaldo por WhatsApp: no hay PHP en dev)
npm run build    # genera /dist listo para cPanel
```

## Despliegue en cPanel (catovi.com)

1. Ejecute `npm run build`. La carpeta `dist/` debe contener: `index.html`, `.htaccess`, `contact.php`, `robots.txt`, `sitemap.xml` y `assets/`.
2. En cPanel → Administrador de archivos, abra la raíz del dominio (`/home/calmohcr/catovi.com`) y active "Mostrar archivos ocultos" para ver `.htaccess`.
3. Suba **el contenido** de `dist/` (no la carpeta) a esa raíz, reemplazando lo anterior.
4. En cPanel → Correo electrónico, cree `no-reply@catovi.com` (remitente del formulario) y verifique que existan `ventas@catovi.com` y `gerencia@catovi.com`.
5. En cPanel → Email Deliverability, confirme que SPF y DKIM estén en verde para catovi.com.
6. Active SSL (AutoSSL) antes de publicar: `.htaccess` fuerza HTTPS.
7. Pruebe: envíe el formulario en `/contacto` y revise la bandeja de ventas@ (y spam la primera vez).

Configuración del correo: constantes al inicio de `public/contact.php` (`RECIPIENT_EMAIL`, `CC_EMAIL`, `FROM_EMAIL`).

## Datos por confirmar antes de publicar

- `src/data/company.ts`: número de WhatsApp y teléfono (provisional `593990000000`), dirección, horario, razón social, redes sociales, `CORPORATE_EMAIL` (info@catovi.com) y coordenadas de la oficina.
- `src/data/projects.ts`: sector, dirección y coordenadas de Torres de Luca, avance, fecha de entrega, áreas, unidades disponibles, precios y especificaciones.
- Imágenes: suba los renders a `public/assets/projects/torres-de-luca/` con los nombres usados en `projects.ts` y cambie `USE_REMOTE_PLACEHOLDERS` a `false`. Suba también el brochure PDF.
- `public/sitemap.xml`: agregue la URL de cada proyecto nuevo.
