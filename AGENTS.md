# AGENTS.md

## Propósito

Este archivo es la guía permanente para cualquier sesión de Codex que trabaje en este repositorio. Debe leerse antes de modificar el proyecto y mantenerse actualizado cuando cambien su arquitectura, comandos, marca o reglas de contenido.

## Proyecto

- **Marca vigente:** AsesoriaNM.
- **Actividad:** servicio personal de asesoramiento y acompañamiento en seguros, prestado por una asesora con experiencia.
- **Posicionamiento obligatorio:** AsesoriaNM ayuda a particulares, familias, autónomos y empresas a entender, comparar y gestionar sus seguros.
- **Colaboración actual:** actualmente solo se trabaja con soluciones de Mapfre. Darle visibilidad sin presentar a la asesora como agente exclusivo de Mapfre.
- **Evolución prevista:** se está trabajando para incorporar acceso a otras aseguradoras. Comunicarlo como una ampliación futura, sin mostrar marcas ni afirmar acceso hasta que esté confirmado.
- **No presentar la actividad como:** correduría independiente, corredora de seguros, mediador autorizado, agencia, aseguradora ni entidad independiente, salvo que el propietario aporte acreditación y pida expresamente ese cambio.
- **Voz:** cercana, clara, profesional, humana y en primera persona cuando habla la asesora. Evitar promesas absolutas, garantías de ahorro o afirmaciones regulatorias no verificadas.
- **Nombre anterior:** Yali Seguros / YaliSeguros. Es legado y debe eliminarse de textos, metadatos, identificadores y nombres internos cuando sea seguro hacerlo.

## Estructura real

El producto principal es una SPA creada con React y Vite ubicada en `AsesoriaNM/`.

- `src/main.jsx`: arranque de React, i18n y estilos globales.
- `src/App.jsx`: layout compartido; oculta el pie en el portal.
- `src/routes/AppRoutes.jsx`: rutas públicas y portal de cliente.
- `src/pages/`: páginas Inicio, Servicios, Sobre mí, Contacto y Portal.
- `src/components/`: navegación, hero, pie, selector de idioma y formularios.
- `src/features/clientPortal/`: portal demostrativo con autenticación y datos simulados.
- `src/services/fakeApi.js`: API simulada; no es un backend real.
- `src/i18n/`: configuración y traducciones ES, EN, CA, EU y GL.
- `src/styles/globals.css` y `tailwind.config.js`: sistema visual y utilidades Tailwind.
- `src/assets/`: imágenes utilizadas por React.
- `index.html`: entrada de Vite y metadatos SEO.
- `indexy.html`: maqueta estática heredada; no es la fuente principal de la aplicación.
- `CLAUDE.md`: documentación heredada y potencialmente desactualizada; `AGENTS.md` prevalece para Codex.

## Tecnología y comandos

- React 18, React Router 6, Vite 5.
- Tailwind CSS 3 y PostCSS.
- i18next, react-i18next y detector de idioma del navegador.
- Instalar: `npm install`.
- Desarrollo: `npm run dev`.
- Compilar/verificar: `npm run build`.
- Vista previa: `npm run preview`.
- Ejecutar los comandos desde la carpeta de la aplicación: `AsesoriaNM/`.
- No hay suite de tests ni lint configurados; como mínimo, ejecutar `npm run build` después de cambios de código o contenido.

## Rutas

- `/`: inicio.
- `/servicios`: catálogo de asesoramiento y coberturas.
- `/sobre-mi`: perfil, valores y trayectoria de la asesora.
- `/contacto`: datos y formulario de contacto.
- `/portal`: portal demostrativo con datos ficticios.
- Cualquier ruta desconocida vuelve al inicio.

## Internacionalización

- Idioma de respaldo: español.
- Idiomas: español (`es`), inglés (`en`), catalán (`ca`), euskera (`eu`) y gallego (`gl`).
- Todo texto de interfaz reutilizable debe vivir en los JSON de `src/i18n/locales/`.
- Al cambiar marca o posicionamiento, revisar los cinco idiomas, además de cualquier texto literal en JSX, HTML, metadatos y datos simulados.
- Mantener exactamente la misma estructura de claves en todos los archivos de traducción.

## Reglas de marca y contenido

- Escribir la marca exactamente como **AsesoriaNM**.
- Describir a la profesional como **asesora de seguros con experiencia** o equivalente natural en cada idioma.
- Usar verbos como asesorar, orientar, revisar, acompañar y ayudar a comparar.
- No afirmar que AsesoriaNM contrata directamente pólizas, representa legalmente al cliente, cobra comisiones de aseguradoras, dispone de acuerdos exclusivos o está autorizada por la DGSyFP sin confirmación documental.
- Al hablar de compañías, indicar con transparencia que Mapfre es la opción disponible actualmente y que se están ampliando colaboraciones. No insinuar que ya existe acceso a otras aseguradoras.
- No inventar teléfono, correo, dirección, cifras de clientes, años, aseguradoras colaboradoras, testimonios, porcentajes de ahorro ni resultados de siniestros. Si ya existen como contenido de demostración, marcarlos o tratarlos como pendientes de validación antes de publicar.
- El portal, sus credenciales, pólizas, expedientes y documentos son demostrativos; nunca presentar sus datos como reales.
- Conservar el tono visual premium actual: azul marino, dorado, tipografía serif para titulares y sans serif para cuerpo.

## Convenciones de implementación

- Componentes funcionales de React y hooks.
- Mantener React Router para navegación interna y `Link` para rutas de la SPA.
- Reutilizar tokens de Tailwind y clases de `globals.css`; evitar colores y estilos arbitrarios cuando exista un token.
- Mantener diseño responsive y accesibilidad básica: textos alternativos, etiquetas, foco, botones semánticos y contraste.
- Evitar dependencias nuevas si el cambio puede resolverse con el stack existente.
- No editar archivos generados en `dist/` ni dependencias en `node_modules/`.
- Preservar cambios del usuario y no reescribir archivos ajenos al objetivo.

## Lista de comprobación

Antes de entregar un cambio:

1. Buscar referencias residuales a `Yali`, `Yali Seguros`, `YaliSeguros`, `correduría`, `corredora`, `brokerage` y equivalentes traducidos.
2. Revisar `index.html`, React, los cinco idiomas, el portal simulado y la maqueta heredada si sigue en el repositorio.
3. Validar los JSON de traducción.
4. Ejecutar `npm run build` desde la carpeta de la aplicación.
5. Informar de contenido comercial o legal que aún necesite datos reales del propietario.
