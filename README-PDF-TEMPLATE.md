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
- Una sola columna, pensada para imprimir en A4 (márgenes 14 × 16 mm) y para lectores ATS
- Cabecera con nombre, puesto y una línea de contacto (ubicación, email, teléfono, web, LinkedIn, GitHub)
- Orden: Perfil, Experiencia, Habilidades, Proyectos, Educación, Certificaciones
- Tipografía Source Sans 3 (Google Fonts) con un único color de acento; sin iconos ni tarjetas
- Cada entrada evita partirse entre páginas (`break-inside: avoid`)

### Contenido compartido con el sitio
- Los bullets de experiencia y proyectos usan solo el campo `text` (el `icon` lo usa la web)
- Habilidades en formato "Categoría: lista", ordenadas por `SKILL_CATEGORY_ORDER` en `view.js`
- La categoría `training` (Kubernetes, Terraform) muestra la nota `skill_note_training` para dejar claro que es conocimiento formativo; la web la omite
- Traducciones desde `data/translations.json` (`pdf_profile_title`, títulos de secciones, etiquetas)

### Generar en macOS
```bash
CHROME_BIN="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" ./build-pdfs.sh
```

## Archivos relacionados
- `pdf-template.html` - Plantilla principal de renderizado
- `assets/css/pdf.css` - Estilos de pantalla e impresión
- `assets/js/pdf/` - Módulos MVC del renderizado
- `build-pdfs.sh` - Script de generación con Chromium headless
- `data/cv-data.json`, `data/translations.json` - Fuentes de datos
