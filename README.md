# VIDEONEXIA 1.2.0 · GitHub Pages

Reproductor independiente, de código abierto (MIT) sin publicidad propia. Interfaz en español y biblioteca local sin inicio de sesión obligatorio.

## Publicación gratuita

1. Crea un repositorio público `Videonexia` en GitHub.
2. Sube **el contenido** de esta carpeta a la raíz de `main` (incluye `index.html`, scripts y archivos de licencia). No subas claves de API ni datos de perfiles.
3. En Settings → Pages, selecciona Deploy from a branch → `main` → `/ (root)` → Save.
4. GitHub muestra la URL cuando termina la publicación; para `lucas266i/Videonexia` sería `https://lucas266i.github.io/Videonexia/` si Pages está habilitado correctamente.

No requiere servidor, compilación ni Node.js. Las fuentes externas se consultan por HTTPS directo desde el navegador. Si una fuente externa falla, se usa un respaldo local de consultas frecuentes (con fecha visible). Los videos y audios oficiales del catálogo integrado se seleccionan sin conexión a esas API de búsqueda, aunque necesitan Internet para reproducirse.

## Crear listas automáticamente

- Abre «Crear lista automática» y escribe una frase corta, por ejemplo: `20 salsa dura` o `30 canciones de salsa dura de los 70`.
- El motor filtra género, artista, década, cantidad y deduplica grabaciones del catálogo curado ampliado.
- Prioriza video oficial, audio publicado por el artista/sello y video letra oficial. Cada entrada comprobada incluye su enlace de origen. No certifica la primera grabación histórica de cada composición.
- La lista se guarda directamente. Si existen menos coincidencias fiables que las pedidas, se indica la cantidad real; no se inventan canciones ni se rellenan con covers. Puedes habilitar muestras de catálogo como complemento.
- Para ampliar la búsqueda, puedes introducir una clave propia de YouTube Data API en el formulario. La consulta se realiza directamente a Google y las coincidencias automáticas se etiquetan como oficiales probables; no se garantiza su autenticidad ni el año de grabación. La clave no se publica ni se guarda en la biblioteca.
- Los videos se abren en el reproductor oficial incorporado cuando lo permite el proveedor; puede mostrar anuncios y limitar el autoplay, la incrustación por región o por derechos. El botón Fuente abre el enlace original. Videonexia no añade publicidad ni descarga contenido de YouTube.

## Fuentes y privacidad

PeerTube (Sepia Search), catálogo musical iTunes (muestras), catálogo oficial de enlaces YouTube verificados al 20-12-2026, y opción Invidious configurada por el usuario. No se incluyen credenciales, telemetría propia, archivos multimedia ni una base de datos remota. Las preferencias, perfiles locales y listas permanecen en localStorage del navegador correspondiente; exporta e importa JSON si necesitas trasladar la biblioteca.

Los respaldos locales consultados el 20-12-2026 son datos de catálogo, no garantía de disponibilidad multimedia. La app sugiere coincidencias de metadatos, no usa un modelo generativo remoto. HLS.js conserva su licencia Apache-2.0.

## Versión 1.2.0: listas con precisión de género e intérprete

- Cantidades de 5 a 100; la cantidad indicada en el prompt prevalece.
- Cuatro filtros independientes: videos oficiales, audios oficiales, videos de otros canales y audios de otros canales. Las fuentes de terceros se identifican como no oficiales; se comprueba la coincidencia del intérprete y título en los metadatos, no el audio.
- Los subgéneros específicos son restricciones, no sugerencias. Salsa de descarga, música jíbara (también en plural), son cubano y otros géneros se distinguen. No se rellenan listas con salsa romántica, covers ni canciones ajenas al prompt.
- Catálogo local de grabaciones ampliado con URLs de video y registros de Apple Music que sirven para identificar canciones. Las muestras (fragmentos) son opcionales y no se presentan como versiones completas. Los resultados exactos dependen de la disponibilidad; si no se alcanza la cantidad se informa.
- Búsqueda ampliada opcional con YouTube Data API propia o instancia Invidious configurada. Las coincidencias no comprobadas manualmente son probables o no oficiales. El servicio externo puede restringir la incrustación o la reproducción.
