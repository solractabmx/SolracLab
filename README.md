# SolracLab

Ecosistema público de desarrollo de solractabmx. Incluye panel web y aplicación Android nativa.

## Componentes
- `web/`: dashboard responsive que consulta repositorios públicos mediante la API de GitHub.
- `web/3d/`: SolracLab 3D Engine, editor web basado en Three.js.
- `android/`: aplicación Android en Kotlin.
- `.github/workflows/`: compilación APK Debug/Release y despliegue GitHub Pages.

## SolracLab 3D Engine — arquitectura inicial

El motor se divide en capas independientes para permitir que el editor crezca sin acoplar la interfaz a los proveedores de IA:

1. **Core de escena:** Three.js administra escena, cámara, luces, objetos y materiales.
2. **Herramientas de edición:** OrbitControls y TransformControls permiten navegar y transformar objetos.
3. **Generación procedural local:** crea primitivas y aplica colores a partir de instrucciones sencillas sin depender de una API.
4. **Importación/exportación:** GLTFLoader importa GLB/GLTF y GLTFExporter exporta modelos GLB.
5. **IA híbrida (siguiente fase):** proveedor local para operaciones básicas y adaptadores remotos detrás de un backend propio. Las claves de API nunca deben guardarse en el cliente web ni en el APK.
6. **Android:** aplicación Kotlin como punto de entrada móvil al editor web responsive; el motor 3D comparte implementación con el panel web.

### Estado de esta primera entrega
- Crear cubo, esfera, cilindro, cono y toroide.
- Seleccionar objetos y editar posición, escala y color.
- Mover, rotar y escalar con controles 3D.
- Importar modelos GLB/GLTF.
- Exportar escena a GLB.
- Generación procedural local de formas básicas desde texto.

La generación IA avanzada desde fotografías o texto libre, escultura, UV, esqueletos, animación avanzada, guardado de proyectos y sincronización en nube son etapas posteriores; no se anuncian como funciones terminadas.

## Requisitos Android
JDK 17, Android SDK 35 y Gradle 8.9. Abre la carpeta `android/` como proyecto Gradle en Android Studio o CodeAssist.

## Publicar el panel
En GitHub abre Settings → Pages y selecciona GitHub Actions como fuente. El workflow `deploy-web.yml` publicará el directorio `web/` al hacer push a `main`.

## APK
El workflow Android APK genera `app-debug.apk` y `app-release-unsigned.apk` como artefactos descargables en Actions. Release no está firmado; configura una firma con GitHub Actions Secrets antes de distribuirlo ampliamente.

## Seguridad
No guardes tokens, contraseñas, keystores ni claves privadas en este repositorio público. La administración autenticada y los proveedores de IA externos deben implementarse mediante backend seguro.
