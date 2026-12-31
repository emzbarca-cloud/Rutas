# Rutas EMZ — edición PWA offline

## Publicación
1. Copia el contenido de esta carpeta a la raíz del repositorio `emzbarca-cloud/Rutas` (donde se publica `/Rutas/`).
2. Conserva la ruta y nombres `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`.
3. Haz commit y push a la rama configurada en GitHub Pages.
4. Abre `https://emzbarca-cloud.github.io/Rutas/` con conexión, espera a que cargue y vuelve a abrirla una vez para que el Service Worker tome control.
5. En Chrome/Edge usa “Instalar aplicación”. En Android, menú de Chrome → “Instalar aplicación” o “Añadir a pantalla principal”.

## Offline
- Paradas/configuración: localStorage compatible más réplica IndexedDB; se migra al abrir.
- Interfaz: el Service Worker precachea el shell y trata de guardar dependencias CDN durante la instalación.
- GPS: requiere permiso y HTTPS; el posicionamiento del dispositivo no requiere internet si el dispositivo dispone de señal GNSS.
- Mapas: el servidor público estándar de OSM no se descarga. Se admite descarga explícita de teselas desde proveedores HTTPS que autoricen uso offline y CORS. El usuario debe verificar licencia y condiciones.
- OSRM, Valhalla y geocodificación siguen siendo servicios online; no se calcula una ruta nueva offline.

## Limitaciones y validación
La descarga de mapas depende de CORS, autorización del proveedor, cuota y disponibilidad. Estimación aproximada de 25 KB por tesela. No se ha validado en dispositivos Android físicos ni en un despliegue GitHub Pages desde este entorno.
