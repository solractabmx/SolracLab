# SolracLab

Ecosistema público de desarrollo de solractabmx. Incluye panel web y aplicación Android nativa.

## Componentes
- `web/`: panel responsive con información pública de GitHub.
- `web/3d/`: SolracLab 3D Engine, editor basado en Three.js.
- `android/`: aplicación Android Kotlin; integra el editor 3D en un WebView con puente nativo para importar y guardar GLB.
- `.github/workflows/`: compilación APK Debug/Release y publicación GitHub Pages.

## SolracLab 3D Engine — v0.3.0 Advanced Modeling

### Arquitectura
1. **Scene Core:** escena, cámara, iluminación, geometrías, objetos y materiales mediante Three.js.
2. **Object Editor:** selección, transformación, escala, rotación y posición.
3. **Mesh Editor:** modo de selección de vértices y caras; transformación de vértices; subdivisión triangular y extrusión de la cara seleccionada.
4. **Procedural Generator:** creación local de primitivas y asignación básica de color a partir de texto en español.
5. **Format Engine:** importación GLB/GLTF y exportación de escena a GLB mediante GLTFLoader y GLTFExporter.
6. **History:** historial de operaciones con deshacer/rehacer.
7. **Android Bridge:** WebView con JavaScript habilitado, selector de archivos para importar modelos y Storage Access Framework para guardar el GLB exportado.
8. **AI Bridge (siguiente etapa):** adaptadores locales y remotos. Los proveedores remotos deberán ejecutarse detrás de un backend; nunca incluir secretos en el cliente o APK.

### Funciones disponibles en v0.3.0
- Crear cubo, esfera, cilindro, cono y toroide.
- Seleccionar objetos en la escena.
- Mover, rotar y escalar objetos.
- Editar vértices con gizmo de transformación.
- Seleccionar caras y extruir la cara triangular seleccionada.
- Subdividir triángulos de una malla.
- Editar color y transformaciones desde el inspector.
- Deshacer y rehacer cambios recientes.
- Importar GLB/GLTF y exportar escena a GLB.
- Generación procedural local de formas básicas a partir de texto.
- Editor integrado dentro de la aplicación Android.

### Límites conocidos de esta etapa
Esta es una base de modelado de mallas, no todavía un sustituto de Blender. La extrusión actual se aplica a una cara triangular seleccionada y la subdivisión divide cada triángulo en cuatro. No incluye todavía selección por lazo, edición UV, retopología, escultura con pinceles, rigging, animación avanzada, guardado de proyectos nativos ni generación IA generativa desde imágenes/texto libre. Esas funciones forman parte del roadmap.

## Android
- JDK 17, Android SDK 35 y Gradle 8.9.
- Abre la carpeta `android/` como proyecto Gradle en Android Studio o CodeAssist.
- La app abre el editor 3D alojado en GitHub Pages; requiere conexión a Internet.
- La importación usa el selector de documentos de Android y la exportación permite elegir dónde guardar el archivo GLB.

## Publicar el panel
En GitHub abre Settings → Pages y selecciona GitHub Actions como fuente. El workflow `deploy-web.yml` publica el directorio `web/` al hacer push a `main`.

## APK
El workflow Android APK genera artefactos Debug y Release. El APK Release se genera sin firma; configura una firma de distribución con GitHub Actions Secrets antes de distribuirlo ampliamente.

## Seguridad
No guardes tokens, contraseñas, keystores ni claves privadas en este repositorio público. Las claves de proveedores IA y los servicios autenticados deben manejarse mediante backend seguro.
