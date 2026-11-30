# Jacks Business Pro & DIGIMODA 360 ACADEMY

Plataforma web corporativa y académica para la industria textil y de confección en Perú.

[![Estado](https://img.shields.io/badge/ESTADO-EN%20PRODUCCI%C3%93N-success?style=for-the-badge)](https://jacksbusinesspro.vercel.app)
[![React](https://img.shields.io/badge/React-18+-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Styled Components](https://img.shields.io/badge/Styled--Components-CSS--in--JS-DB7093?style=for-the-badge&logo=styled-components&logoColor=white)](https://styled-components.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://jacksbusinesspro.vercel.app)

- **Sitio en vivo:** [https://jacksbusinesspro.vercel.app](https://jacksbusinesspro.vercel.app)
- **Reportar un problema:** [GitHub Issues](https://github.com/JFVela/jacksbusinesspro/issues)

![Vista previa de Jacks Business Pro y DIGIMODA 360 ACADEMY](./public/og-image.jpg)

---

## 📋 Índice

- [Descripción y problema que resuelve](#-descripción-y-problema-que-resuelve)
- [Funcionalidades principales](#-funcionalidades-principales)
- [Decisiones técnicas](#-decisiones-técnicas)
- [Tecnologías utilizadas](#-tecnologías-utilizadas)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Cómo ejecutar el proyecto localmente](#-cómo-ejecutar-el-proyecto-localmente)
- [Próximos pasos](#-próximos-pasos)
- [Autor](#-autor)
- [Licencia](#-licencia)

---

## 🎯 Descripción y problema que resuelve

**Jacks Business Pro** es una empresa peruana con sede en Gamarra (La Victoria, Lima) dedicada a la distribución autorizada de software CAD **Audaces** y a la formación técnica especializada a través de **DIGIMODA 360 ACADEMY**.

- **El problema:** Talleres de confección, patronistas y empresas textiles necesitaban un canal digital claro que diferenciara sus dos líneas de negocio (venta de licencias B2B y capacitación técnica aplicada) y facilitara tanto la solicitud de demostraciones como la descarga de información académica sin fricciones.
- **La solución:** Una aplicación web moderna, responsiva y orientada a conversión que centraliza el portafolio de soluciones Audaces, los programas de especialización, el acceso al Aula Virtual Q10 y canales directos de atención comercial.

---

## 🚀 Funcionalidades principales

- **Arquitectura multipágina (SPA):** Navegación fluida sin recargas entre *Inicio*, *Soluciones Audaces*, *DIGIMODA 360 ACADEMY*, *Nosotros* y *Contacto*.
- **Cotización contextual por WhatsApp:** Botones de acción que redirigen directamente a WhatsApp con mensajes preconfigurados según el módulo de software (Patrones, Tizada, Digiflash, 3D, Idea) o programa académico seleccionado.
- **Formulario comercial sin backend propio:** Envío asíncrono de solicitudes de asesoría directamente al correo corporativo mediante FormSubmit AJAX, con validación de campos y estados de retroalimentación en tiempo real.
- **Descarga optimizada de brochure:** Alojamiento estático del brochure académico en PDF dentro de `public/docs/` para descarga inmediata sin penalizar el peso del bundle JavaScript.
- **Ubicación y canales sociales:** Integración responsiva de Google Maps (Golden Plaza, Gamarra) y enlaces directos a redes sociales y plataforma Q10.

---

## 🧠 Decisiones técnicas

- **Sistema de diseño consistente (`:root` + Styled-Components):** Se centralizaron tokens de color, tipografía, radios y sombras en variables CSS globales combinadas con componentes reutilizables (`Contenedor`, `BaseSection`, `IconBox`, `BtnPrimary`, `BtnWhatsapp`), evitando duplicación de estilos y asegurando contraste accesible.
- **Compatibilidad SEO y rastreadores de publicidad:** Al ser una SPA en React, se configuró contenido HTML inicial en `index.html`, etiquetas Open Graph, `robots.txt` y `sitemap.xml` para permitir la correcta lectura por parte de motores de búsqueda y rastreadores publicitarios.
- **Enrutamiento SPA en producción (`vercel.json`):** Se implementaron reglas de reescritura (`rewrites`) hacia `/index.html` para evitar errores `404` al recargar rutas internas o acceder directamente desde enlaces externos.

---

## 🛠️ Tecnologías utilizadas

- **Frontend:** React + Vite
- **Estilos y Layout:** Styled-Components + Sistema de grillas responsivo (Bootstrap Grid)
- **Enrutamiento:** React Router DOM
- **Iconografía:** Lucide React
- **Optimización de medios:** `react-lazy-load-image-component`
- **Integración de formularios:** FormSubmit API (AJAX)
- **Despliegue:** Vercel

---

## 📂 Estructura del proyecto

```text
jacksbusinesspro/
├── public/
│   ├── docs/               # Brochure PDF descargable
│   ├── og-image.jpg        # Imagen de vista previa Open Graph
│   ├── robots.txt          # Permisos para rastreadores web y Ads
│   └── sitemap.xml         # Mapa del sitio para indexación
├── src/
│   ├── assets/images/      # Recursos gráficos optimizados
│   ├── components/ui/      # Componentes estilizados reutilizables
│   ├── pages/              # Vistas principales (Home, Academia, Audaces, Nosotros, Contacto)
│   └── main.jsx            # Punto de entrada de la aplicación
├── index.html              # Metadatos SEO, Open Graph y tipografías
├── package.json            # Dependencias y scripts
└── vercel.json             # Configuración de rutas SPA en Vercel
```

---

## 💻 Cómo ejecutar el proyecto localmente

Sigue estos pasos para levantar el entorno de desarrollo en tu máquina:

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/JFVela/jacksbusinesspro.git
   ```

2. **Ingresa a la carpeta del proyecto:**
   ```bash
   cd jacksbusinesspro
   ```

3. **Instala las dependencias:**
   ```bash
   npm install
   ```

4. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

5. Abre en tu navegador la URL local que indica Vite (por defecto `http://localhost:5173`).

---

## 🗺️ Próximos pasos

- [x] Maquetación responsiva completa de las 5 vistas principales.
- [x] Implementación de formulario de contacto funcional y enlaces dinámicos a WhatsApp.
- [x] Configuración de SEO base, Open Graph, `sitemap.xml` y `robots.txt`.
- [ ] Reemplazo de imágenes temporales por fotografías oficiales en formato **WebP** comprimido.
- [ ] Vinculación de dominio corporativo propio en Vercel.

---

## 👨‍💻 Autor

| Foto | Desarrollador | Rol |
| :---: | :--- | :--- |
| ![Foto de perfil de Juan Ramón Figueroa Vela](https://github.com/JFVela.png) | **[Juan Ramón Figueroa Vela](https://github.com/JFVela)** | Desarrollo Frontend, Arquitectura UI y Despliegue |

---

## 📄 Licencia

Este proyecto fue desarrollado a medida para **Jacks Business Pro** y **DIGIMODA 360 ACADEMY**. El código fuente se publica con fines de portafolio técnico; las marcas, logotipos y materiales comerciales pertenecen a sus respectivos propietarios.
