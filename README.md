# Manino Analytics

Inteligencia comercial de **Manino Coffee Dealer & Curator**. Cargás tus CSV de clientes, ventas
e inventario, y la aplicación calcula ventas, utilidad, comportamiento de clientes, predicción de
recompra y el pedido recomendado para el lunes.

**Privacidad:** todo el procesamiento ocurre en tu navegador con JavaScript. No hay backend, no
hay base de datos, no hay autenticación, no se usa `localStorage` ni cookies para tus datos
comerciales, y ningún CSV se envía a ningún servidor. Al cerrar o recargar la pestaña, todo lo
cargado desaparece — es intencional.

## Ejecutar localmente

Necesitás [Node.js](https://nodejs.org) instalado (versión 18 o superior).

```bash
npm install
npm run dev
```

Abrí la URL que te muestre la terminal (normalmente `http://localhost:5173`).

## Crear producción

```bash
npm run build
```

Esto genera la carpeta `dist/` con la aplicación lista para publicar en cualquier hosting estático.

---

## Subir a GitHub (paso a paso)

1. Entrá a [github.com](https://github.com) e iniciá sesión (o creá una cuenta si no tenés).
2. Hacé clic en el botón verde **"New"** (o el ícono `+` arriba a la derecha → "New repository").
3. Ponele un nombre, por ejemplo `manino-analytics`. Dejalo en **Private** si preferís que nadie
   más lo vea (recomendado, ya que el código incluye tu lógica de negocio).
4. No marques ninguna casilla de "Add README" ni ".gitignore" — este proyecto ya los trae.
5. Hacé clic en **"Create repository"**.
6. GitHub te va a mostrar comandos. En tu computadora, dentro de la carpeta del proyecto
   (`manino-analytics`), abrí una terminal y ejecutá:

```bash
git init
git add .
git commit -m "Primera versión de Manino Analytics"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/manino-analytics.git
git push -u origin main
```

   (Reemplazá `TU-USUARIO` por tu usuario de GitHub — el link exacto también te lo muestra GitHub
   después del paso 5.)

7. Recargá la página de tu repositorio en GitHub: deberías ver todos los archivos ahí.

---

## Desplegar en Vercel (paso a paso)

1. Entrá a [vercel.com](https://vercel.com) y creá una cuenta (podés usar "Continue with GitHub"
   para conectar ambas cuentas de una vez).
2. En el panel de Vercel, hacé clic en **"Add New..." → "Project"**.
3. Vercel te va a pedir conectar tu cuenta de GitHub si no lo hiciste antes — autorizalo.
4. Buscá y seleccioná el repositorio `manino-analytics` que acabás de subir, y hacé clic en
   **"Import"**.
5. En la pantalla de configuración:
   - **Framework Preset:** Vercel debería detectar automáticamente "Vite". Si no, seleccionalo manualmente.
   - **Build Command:** `npm run build` (ya viene preconfigurado en `vercel.json`).
   - **Output Directory:** `dist` (también preconfigurado).
   - No hace falta agregar ninguna variable de entorno — esta app no las necesita.
6. Hacé clic en **"Deploy"**.
7. Esperá 1-2 minutos. Cuando termine, Vercel te va a mostrar una URL como
   `https://manino-analytics-tuusuario.vercel.app` — esa es tu aplicación en producción.
8. Abrí esa URL, entrá a la pestaña **Datos** y cargá tus CSV para probar que todo funcione.

Cada vez que subas cambios nuevos a la rama `main` de GitHub (`git push`), Vercel va a volver a
desplegar automáticamente la última versión.

---

## Estructura del proyecto

```
manino-analytics/
├── package.json
├── vite.config.js
├── vercel.json
├── index.html
├── src/
│   ├── main.jsx / App.jsx
│   ├── styles/         → paleta de colores y tipografía
│   ├── data/            → tabla maestra de costos por defecto
│   ├── utils/            → parsing, importación CSV, analítica, predicción, inventario
│   ├── hooks/            → estado central de la aplicación (useDashboardData)
│   ├── components/       → piezas de interfaz reutilizables
│   └── pages/             → una carpeta por sección de la navegación
└── public/
```

## Flujo de uso

1. Abrí la app → pestaña **Datos**.
2. Cargá `ventas.csv` (obligatorio), y opcionalmente `clientes.csv` e `inventario.csv`.
3. Confirmá qué columna de tu CSV corresponde a cada dato (cliente, fecha, producto, etc.).
4. Revisá **Inicio** para el resumen ejecutivo, **Clientes** y **Recompras** para saber a quién
   contactar, **Inventario** y **Pedido semanal** para preparar el pedido del lunes.
5. Ajustá costos en la pestaña **Costos** si hace falta.
6. Exportá cualquier tabla a CSV con los botones de descarga.
7. Cerrá la pestaña cuando termines — nada queda guardado.
