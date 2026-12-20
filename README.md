# VIDEONEXIA 1.1.0 · GitHub Pages

Reproductor independiente, de código abierto (MIT) sin publicidad propia. Interfaz en español y biblioteca local sin inicio de sesión obligatorio.

## Publicación gratuita

1. Crea un repositorio público `Videonexia` en GitHub.
2. Sube **el contenido** de esta carpeta a la raíz de `main` (incluye `index.html`, scripts y archivos de licencia). No subas claves de API ni datos de perfiles.
3. En Settings → Pages, selecciona Deploy from a branch → `main` → `/ (root)` → Save.
4. GitHub muestra la URL cuando termina la publicación; para `lucas266i/Videonexia` sería `https://lucas266i.github.io/Videonexia/` si Pages está habilitado correctamente.

No requiere servidor, compilación ni Node.js. Las fuentes externas se consultan por HTTPS directo desde el navegador. Si una fuente externa falla, se usa un respaldo local de consultas frecuentes (con fecha visible). Los videos y audios oficiales del catálogo integrado se seleccionan sin conexión a esas API de búsqueda, aunque necesitan Internet para reproducirse.

## Crear listas automáticamente

- Abre «Crear lista automática» y escribe una frase corta, por ejemplo: `20 salsa dura` o `30 canciones de salsa dura de los 70`.
- El motor filtra género, artista, década, cantidad y deduplica grabaciones del catálogo curado de 66 entradas.
- Prioriza video oficial, audio publicado por el artista/sello y video letra oficial. Cada entrada comprobada incluye su enlace de origen. No certifica la primera grabación histórica de cada composición.
- La lista se guarda directamente. Si existen menos coincidencias fiables que las pedidas, se indica la cantidad real; no se inventan canciones ni se rellenan con covers. Puedes habilitar muestras de catálogo como complemento.
- Para ampliar la búsqueda, puedes introducir una clave propia de YouTube Data API en el formulario. La consulta se realiza directamente a Google y las coincidencias automáticas se etiquetan como oficiales probables; no se garantiza su autenticidad ni el año de grabación. La clave no se publica ni se guarda en la biblioteca.
- Los videos se abren en el reproductor oficial incorporado cuando lo permite el proveedor; puede mostrar anuncios y limitar el autoplay, la incrustación por región o por derechos. El botón Fuente abre el enlace original. Videonexia no añade publicidad ni descarga contenido de YouTube.

## Fuentes y privacidad

PeerTube (Sepia Search), catálogo musical iTunes (muestras), catálogo oficial de enlaces YouTube verificados al 20-12-2026, y opción Invidious configurada por el usuario. No se incluyen credenciales, telemetría propia, archivos multimedia ni una base de datos remota. Las preferencias, perfiles locales y listas permanecen en localStorage del navegador correspondiente; exporta e importa JSON si necesitas trasladar la biblioteca.

Los respaldos locales consultados el 20-12-2026 son datos de catálogo, no garantía de disponibilidad multimedia. La app sugiere coincidencias de metadatos, no usa un modelo generativo remoto. HLS.js conserva su licencia Apache-2.0.
