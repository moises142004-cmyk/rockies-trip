# Jime & Moi — Toronto + Niagara 🍁

Planner del viaje de invierno **24 Dic 2026 – 2 Ene 2027**: base en Toronto con 4 días de auto (27–31 dic): Wonderland, trineo en Centennial Park, Niagara Falls y un día de shopping. **Vuelos comprados** (Porter PD790 SJO→YYZ 23–24 dic · Air Transat TS112 YYZ→SJO 2 ene). La raíz `/` redirige a `toronto.html`.

`calgary.html` (ruta Calgary, Plan B) está **escondido**: no aparece en el menú. `/` sirve `toronto.html` (rewrite, sin redirect).

- **`ahorro.html` — Ahorro** · cobrables vs pagables del 15 nov al 15 dic, con el viaje adentro: ¿alcanza o hay que generar más? Los ingresos y gastos personales NO están en el código: se cargan con un link personal (`#p=…`) y viven en localStorage del dispositivo.

Sitio estático, sin build ni dependencias de servidor. Secciones:

- **`toronto.html` — Mapa principal** · itinerario de 10 días, presupuesto y checklist de lo que falta reservar (`toronto-routes.js`, `toronto-photos.js`). Tesoros agrupados por tipo (`grp` en `SPOTS`: burgers, Korean BBQ, Japanese BBQ, steaks, comida viral, hype, thrift, temporada, planes) y filtro **🔥 Viral ahora** (campo `hot`). Botón **Guardar el mapa offline** (zoom de calle de todos los lugares al service worker) y prefetch de tiles al tocar un lugar. Al cambiar paradas de un día, regenerar su ruta OSRM en `toronto-routes.js` (empieza y termina en el Airbnb).
- **`calgary.html` — Plan B (Rockies, escondido)** · itinerario de 7 días (base doble: Calgary + Canmore), rutas que siguen calles reales (geometría OSRM horneada en `routes.js`), marcadores y galerías de fotos reales (`photos.js`) por cada punto.
- **`viaje.html` — Presentación** · el viaje como presentación: portada con la línea de los 10 días, un slide por día con paradas que cambian la foto, qué incluye y cuenta regresiva. Flechas, swipe o `viaje.html#5` para ir a un slide. Usa `toronto-data.js`.
- **`auto.html` — Auto (con contraseña)** · cotizaciones del alquiler en Pearson para conductor de 22, de menor a mayor en 3 planes (6 días 24–30 dic, 4 días 27–31 dic, 4 días más grande). Showroom 3D (three.js r128, `auto-3d.js`): carrocerías genéricas a las medidas reales de cada modelo, vista desde adentro (manejando, copiloto, atrás, 3ª fila) y entorno de invierno. Fotos de Wikimedia Commons en `img/autos/` con crédito. Datos y links de reserva en `auto-data.js` (las ofertas de DiscoverCars vencen en 1–2 días). El candado es del lado del navegador: guarda privacidad casual, no es seguridad fuerte.
- **`inventario.html` — Inventario** · lista de empaque de invierno; marcar empacado, agregar ítems, marcar "comprado allá". Se guarda en el navegador (localStorage).
- **`costos.html` — Costos** · **Qué pagar primero** (`PAYMENTS` en `toronto-data.js`, en orden de fecha; "marcar pagado" se comparte en Supabase `trip_settings.paid`), presupuesto del plan (`COSTS`) y gastos anotados (`trip_costs`, compartidos). Los gastos anteriores al 1 nov 2026 son del plan Calgary: se muestran plegados y no suman.

Archivos compartidos: `style.css` (sistema de diseño + nav) y `store.js` (helpers de localStorage).

> Nota: los datos de Inventario y Costos son **por dispositivo** (localStorage), no se sincronizan entre teléfonos/computadoras.

## Datos: rutas y fotos
- **Rutas** (`routes.js`): geometría de carretera precalculada con OSRM (`overview=simplified`) y horneada como `[lat,lng]` por día — funciona sin red ni API key.
- **Fotos** (`photos.js`): URLs reales hotlinkeadas, keyed por `pk`. Wikimedia (`Special:FilePath`, hotlink-safe) para landmarks; sitios oficiales para negocios. Si una imagen falla, cae a un placeholder con ícono.

## Local
Servir la carpeta (no abrir con `file://`, para que localStorage funcione por origen):
```bash
python3 -m http.server 8765
# abrir http://localhost:8765
```

## Deploy
Auto-deploy a Vercel en cada `git push` a `main`.
