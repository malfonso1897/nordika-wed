# Nordika Ice Demo

Demo comercial en Next.js con páginas públicas para clientes y un acceso interno temporal para el panel de administración.

## Desarrollo local

1. Instala dependencias con `npm install`.
2. Copia `.env.example` a `.env.local`.
3. Ajusta `ADMIN_DEMO_USER` y `ADMIN_DEMO_PASSWORD` si quieres cambiar el acceso demo.
4. Si quieres emular la URL final en metadata y enlaces sociales, ajusta `SITE_URL`.
5. Arranca el entorno con `npm run dev`.

La app quedará disponible en http://localhost:3000.

## Acceso admin demo

- Ruta: `/ingresar`
- Panel protegido: `/admin`
- En local, si no defines variables de entorno, el acceso demo usa `admin` / `nordika2026`.
- En despliegues compartidos, configura siempre las credenciales por entorno y no las muestres en pantalla.

## Despliegue en Vercel

1. Sube este proyecto a GitHub.
2. Importa el repositorio en Vercel.
3. En `Settings > Environment Variables`, crea estas variables:
	- `ADMIN_DEMO_USER`
	- `ADMIN_DEMO_PASSWORD`
	- `ADMIN_DEMO_SESSION`
4. Si vas a usar dominio propio y quieres forzar la URL canónica, añade también `SITE_URL`.
5. Lanza el despliegue.

Con eso podrás compartir la URL pública de la demo sin exponer las credenciales dentro de la interfaz. Si no defines `SITE_URL`, la app usa automáticamente la URL de Vercel para previews y producción.

## Checklist de publicación

1. Ejecuta `npm run lint`.
2. Ejecuta `npm run build`.
3. Configura `ADMIN_DEMO_USER`, `ADMIN_DEMO_PASSWORD` y `ADMIN_DEMO_SESSION` en Vercel.
4. Añade `SITE_URL` solo si quieres fijar un dominio canónico concreto.
5. Verifica `/ingresar`, `/admin` y las páginas públicas tras desplegar.

## Estado actual

- `npm run build` funciona correctamente.
- `npm run lint` funciona correctamente.
- El panel admin es una demo visual con datos mock.
- El acceso demo del panel depende de variables de entorno en despliegues compartidos.
