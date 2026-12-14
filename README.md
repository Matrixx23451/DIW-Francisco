# I Rally & Concentración Histórica Classic Motor

Plataforma web oficial de la **Asociación Classic Motor Club** para la gestión, difusión e inscripción de equipos en el **I Rally & Concentración Histórica Classic Motor** (regularidad histórica FEVA).

Desarrollada con **Angular 21 (Standalone Components)**, **Angular Signals**, **SCSS modular (BEM + Mobile-First)** y verificada visualmente con **Playwright MCP** en móvil (`375px`), tablet (`768px`) y escritorio (`1440px`).

---

## Enlaces de entrega

- **Repositorio público (GitHub / GitLab):** https://github.com/Matrixx23451/DIW-Francisco
- **Aplicación desplegada en producción (Vercel / Netlify / GitHub Pages):** https://proyecto-angular-psi.vercel.app

---

## Instalación y ejecución local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm start
# Disponible en http://localhost:4200

# 3. Compilar para producción
npm run build

# 4. Generar paquete ZIP de entrega (conservando .git y excluyendo node_modules/.angular/dist)
npm run package:zip
```

---

## Estructura del proyecto

```text
├── public/
│   ├── data/
│   │   ├── vehiculos.json          # Catálogo oficial de vehículos clásicos
│   │   └── itinerario.json         # Programa oficial y tramos cronometrados
│   └── images/                     # Ilustraciones SVG técnicas y planos de ruta
├── scripts/
│   └── package-zip.ps1             # Script de empaquetado DIW-T1-NN.zip
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/             # Interfaces TypeScript (Vehiculo, Itinerario)
│   │   │   └── services/           # RallyService con Signals y HttpClient
│   │   ├── pages/
│   │   │   ├── inicio/             # Portada, destacados y mapa del Parque Cerrado
│   │   │   ├── catalogo/           # Catálogo reactivo con signal() y computed()
│   │   │   ├── itinerario/         # Cronograma y perfil altimétrico
│   │   │   ├── inscripcion/        # Formulario reactivo con validaciones y dorsal
│   │   │   └── guia-estilo/        # Tokens de diseño, tipografía y componentes vivos
│   │   └── shared/components/      # Navbar, Footer y VehiculoCard (BEM)
│   └── styles/                     # _variables.scss, _mixins.scss, _reset.scss, _utilities.scss
├── MANUAL_PROYECTO.md              # Guía pedagógica paso a paso para defensa en clase
└── README.md
```

---

## Galería de capturas 

### Escritorio (`1440x900`)
| Inicio | Catálogo | Itinerario |
| :---: | :---: | :---: |
| ![Inicio 1440px] | ![Catálogo 1440px] | ![Itinerario 1440px] |

| Inscripción | Guía de Estilo |
| :---: | :---: |
| ![Inscripción 1440px] | ![Guía de Estilo 1440px] |

### Tablet (`768x1024`) y Móvil (`375x812`)
- Móvil (`375px`): 
- Tablet (`768px`): 
---

## Declaración del uso de herramientas de apoyo e Inteligencia Artificial

- **Herramientas empleadas:** Asistente de arquitectura y código basado en IA + Playwright MCP para automatización y verificación visual en navegador real Chromium.
- **Áreas asistidas:**
  - Diseño de la arquitectura modular en Angular Standalone.
  - Generación de datos mock (`vehiculos.json`, `itinerario.json`).
  - Maquetación SCSS pura con tokens centralizados, metodología BEM (máximo 3 niveles de anidamiento) y enfoque Mobile-First.
 

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría»
