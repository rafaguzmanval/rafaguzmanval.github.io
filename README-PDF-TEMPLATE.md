# Plantilla PDF Mejorada

## Descripción
`pdf-template.html` es la vista específica para generar versiones PDF del CV (una por idioma) mediante Chromium headless. Al abrirse directamente con `file://` se renderiza en blanco: necesita un servidor HTTP porque carga los datos desde `data/translations.json` y `data/cv-data.json` con `fetch()`.

## Generación de PDFs

Requiere Chromium y un servidor local (el script levanta uno en el puerto 8765 si no está activo):

```bash
./build-pdfs.sh
```

Genera:
- `data/CV-rafael-guzman-es.pdf`
- `data/CV-rafael-guzman-en.pdf`

El idioma se selecciona con el parámetro `?lang=es` o `?lang=en` en la URL.

## Estructura MVC
- `data/cv-data.json` y `data/translations.json` actúan como modelo
- `pdf-template.html` y `assets/css/pdf.css` contienen la vista
- `assets/js/pdf/model.js` carga y valida los datos
- `assets/js/pdf/view.js` renderiza el contenido usando nodos DOM y `textContent`
- `assets/js/pdf/controller.js` coordina la carga, el idioma y el estado de error

## Características

### Diseño visual
- Hero con dos columnas: foto/name/título + datos de contacto
- Secciones con tarjetas: habilidades (por categoría con iconos Font Awesome), experiencia, proyectos, educación y certificaciones
- Soporte de impresión (`@media print`, página A4 con márgenes de 15 mm)

### Contenido compartido con el sitio
- Bullets de experiencia con esquema `{"icon": "...", "text": "..."}`: se renderizan con `<i class="fas fa-{icon}"></i>` más el texto
- Traducciones desde `data/translations.json` (títulos de secciones, etiquetas)
- Categorías de habilidades filtran `version_control` en el PDF para ahorrar espacio
- Nota media con la clase `.education-gpa` traducida ("Nota Media"/"GPA")

## Archivos relacionados
- `pdf-template.html` - Plantilla principal de renderizado
- `assets/css/pdf.css` - Estilos de pantalla e impresión
- `assets/js/pdf/` - Módulos MVC del renderizado
- `build-pdfs.sh` - Script de generación con Chromium headless
- `data/cv-data.json`, `data/translations.json` - Fuentes de datos
