# Nota: cómo leer y editar el Site Plan

Este archivo explica las decisiones añadidas a `siteplan.html` y cómo se conectan con `styles/siteplan.css`.

## Nombre del sitio

La sección **Site Name** presenta el nombre propuesto: **Israel J. Betancourt | Software Developer**. El texto explica que el nombre identifica al profesional y deja claro que la página es un portafolio de desarrollo de software. Si cambias el enfoque profesional, edita el nombre en esa sección y también el `<title>` del `<head>`.

## Propósito y escenarios

**Site Purpose** resume para quién es el sitio y qué podrán encontrar empleadores y colaboradores. **Scenarios** conserva las dos preguntas iniciales y agrega preguntas prácticas sobre tecnologías, proyectos y contacto. Los escenarios sirven para decidir qué información y enlaces debe incluir el portafolio.

## Contenido

La lista **Content** desglosa las partes previstas: introducción, experiencia, habilidades, proyectos y contacto. Es una guía para construir la página final; todavía no significa que todas esas páginas o funciones estén implementadas.

## Paleta de colores

Los tres `span` dentro de `<div class="swatches">` muestran los colores elegidos. Sus fondos se controlan en CSS con las variables de `:root`:

- `--primary-color`: vino, usado como fondo predominante.
- `--primary-background-color`: verde azulado, usado en bordes y detalles estructurales.
- `--secondary-background-color`: durazno, usado en el encabezado, el pie y texto sobre fondos oscuros.

Si modificas los hexadecimales, actualiza también el texto del `span` correspondiente para que la muestra y su etiqueta coincidan.

## Tipografía

El plan propone **Georgia** para títulos y **Arial** para párrafos y controles. En CSS, `--heading-font-family` y `--body-font-family` guardan esas elecciones. Las reglas para `h1`, `h2`, `h3` y el `body` las aplican de verdad; no son solo una descripción escrita. Son fuentes del sistema, así que no requieren descargar una fuente externa.

## Wireframes

Los esquemas son diagramas HTML/CSS, no capturas de la página final. El wireframe de escritorio pone la navegación arriba, la introducción debajo, experiencia y habilidades en dos columnas, después los proyectos y el contacto. El móvil usa los mismos bloques en una sola columna y cambia la navegación a un menú. Las reglas de `.wireframe-grid` y `.wireframe-columns` definen esa organización y se adaptan al ancho disponible.

## Archivos

- `siteplan.html`: contenido y estructura del documento de planificación.
- `styles/siteplan.css`: colores, fuentes, espaciado y presentación adaptable.
- `siteplan-notes.md`: esta explicación, separada del documento que verá el visitante.

---

# Site Plan Notes: How to Read and Edit the Document

This note explains the decisions in `siteplan.html` and how they connect to `styles/siteplan.css`.

## Site Name

The **Site Name** section proposes **Israel J. Betancourt | Software Developer**. It identifies the professional behind the portfolio and makes the site's focus on software development clear. If the professional focus changes, update the name in this section and the `<title>` in the document `<head>`.

## Purpose and Scenarios

**Site Purpose** explains who the site is for and what employers and collaborators can find there. **Scenarios** preserves the original questions and adds practical questions about technologies, projects, and contact information. These scenarios help determine which details and links the portfolio should provide.

## Content

The **Content** list outlines the planned sections: introduction, experience, skills, projects, and contact information. It is a guide for building the final website; it does not mean that every page or feature has already been implemented.

## Color Palette

The three `span` elements inside `<div class="swatches">` display the selected colors. Their backgrounds are controlled by the variables in `:root`:

- `--primary-color`: wine red, used as the predominant page background.
- `--primary-background-color`: teal green, used for borders and structural details.
- `--secondary-background-color`: peach, used for the header, footer, and text on dark backgrounds.

When changing the hex values, update the text inside the corresponding `span` so its label matches the displayed swatch.

## Typography

The plan uses **Georgia** for headings and **Arial** for paragraphs and controls. The CSS variables `--heading-font-family` and `--body-font-family` store these choices. Rules for `h1`, `h2`, `h3`, and `body` apply the fonts to the actual document, so typography is not just described in the plan. Both are system fonts and do not require an external font download.

## Wireframes

The wireframes are HTML/CSS diagrams, not screenshots of the final website. The desktop layout places navigation at the top, the introduction below it, experience and skills side by side, followed by projects and contact information. The mobile layout stacks the same content in one column and changes the navigation to a menu. The `.wireframe-grid` and `.wireframe-columns` rules define this arrangement and adapt it to the available screen width.

## Files

- `siteplan.html`: content and structure of the planning document.
- `styles/siteplan.css`: colors, fonts, spacing, and responsive presentation.
- `siteplan-notes.md`: this explanation, separate from the document visitors will see.
