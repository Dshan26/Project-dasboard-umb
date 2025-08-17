# Dashboard Administrativo — Inventario & Ventas

Aplicación web para visualización y gestión básica de inventario y ventas.
Construida con **React.js** (Vite), **CSS Grid/Flexbox**, **Recharts** (visualizaciones) y **json-server** (API mock).

## ✨ Características

* **Layout avanzado** con **CSS Grid** (sidebar, header, main, footer) y componentes internos con **Flexbox**.
* **Sidebar colapsable** y navegación accesible (`aria-current`, foco visible, skip link).
* **Tarjetas de resumen** (métricas clave).
* **Tabla de productos** con **búsqueda con debounce**, filtro **Stock bajo (≤10)**, y mensaje dinámico (`aria-live`).
* **Gráfico de ventas mensual** con **Recharts** y selector de año.
* **Diseño responsivo** para escritorio, tablet y móvil (media queries, toolbar adaptable).
* **Buenas prácticas de accesibilidad**: roles ARIA, foco visible, `prefers-reduced-motion`, contraste mejorado.

## 🧰 Stack tecnológico

* **Frontend:** React.js 18 + Vite
* **Estilos:** CSS nativo (variables CSS, Grid y Flexbox)
* **Charts:** Recharts
* **Mock API:** json-server
* **Iconos:** react-icons
* **Linter:** ESLint (config básica de Vite)

> Requisitos: **Node.js ≥ 18** y npm.

## 🚀 Puesta en marcha (Local)

```bash
# 1) Instalar dependencias
npm install

# 2) Ejecutar Frontend + API mock en paralelo
npm run dev
```

* Frontend: `http://localhost:5173`
* Mock API: `http://localhost:4000`

### Scripts disponibles

```json
{
  "scripts": {
    "dev": "concurrently \"npm run dev:client\" \"npm run dev:api\"",
    "dev:client": "vite",
    "dev:api": "json-server --watch server/db.json --port 4000",
    "build": "vite build",
    "preview": "vite preview --port 5173"
  }
}
```

## 🗂️ Estructura del proyecto

```
src/
  components/
    Header.jsx
    Sidebar.jsx
    Footer.jsx
    ProductTable.jsx
    SalesChart.jsx
  pages/
    Dashboard.jsx
  services/
    api.js
  css/
    variables.css
    layout.css
server/
  db.json
evidencias/
  escritorio.png
  tablet.png
  movil.png
```

## 🔌 Endpoints (json-server)

* **Métricas:** `GET /metrics`
* **Productos:**

  * `GET /products`
  * `GET /products?q=<texto>` (búsqueda por nombre/SKU/categoría)
  * `GET /products?stock_lte=10` (stock bajo)
* **Pedidos recientes:** `GET /orders?_limit=10&_sort=date&_order=desc`
* **Ventas por mes:** `GET /sales` (filtrado por año en el front)

## ♿ Accesibilidad

* Roles ARIA: `navigation`, `banner`, `main`, `contentinfo`.
* `aria-live="polite"` para anunciar cantidad de resultados en tabla.
* Navegación por teclado (foco visible `:focus-visible`, botón de colapso accesible).
* Soporte a preferencias del usuario: `prefers-reduced-motion`, alto contraste opcional.

## 📱 Responsividad

* **≤ 768px**: layout pasa a **una columna** (header → sidebar → main → footer).
* Toolbar de productos se apila; tabla con scroll horizontal; gráfico ajusta su altura.
* Cards del resumen se vuelven 1 por fila en **≤ 480px**.

## 🖼️ Evidencias

Las capturas se encuentran en `/evidencias`:

* `escritorio.png`
* `tablet.png`
* `movil.png`

> En el README se pueden visualizar directamente:
>
> ![Escritorio](./evidencias/escritorio.png)
>
> ![Tablet](./evidencias/tablet.png)
>
> ![Móvil](./evidencias/movil.png)

## 🧠 Decisiones de diseño

* **Separación de responsabilidades:** `components/`, `pages/`, `services/`, `css/`.
* **Variables CSS** para colores, sombras y radios → fácil theming.
* **Grid** para estructura global; **Flexbox** para organización interna.
* **API mock** permite iterar rápido el frontend y luego reemplazar por backend real (mismos endpoints).

## 🧪 Construcción y preview

```bash
npm run build
npm run preview
```

