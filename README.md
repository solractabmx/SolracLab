# SolracLab

Ecosistema público de desarrollo de solractabmx. Incluye panel web y aplicación Android nativa.

## Componentes
- web/: dashboard responsive que consulta repositorios públicos mediante la API de GitHub.
- android/: aplicación Android en Kotlin.
- .github/workflows/: compilación APK Debug/Release y despliegue GitHub Pages.

## Requisitos Android
JDK 17, Android SDK 35 y Gradle 8.9. Abre la carpeta android/ como proyecto Gradle en Android Studio o CodeAssist.

## Publicar el panel
En GitHub abre Settings → Pages y selecciona GitHub Actions como fuente. El workflow deploy-web.yml publicará el directorio web/ al hacer push a main.

## APK
El workflow Android APK genera app-debug.apk y app-release-unsigned.apk como artefactos descargables en Actions. Release no está firmado; configura una firma con GitHub Actions Secrets antes de distribuirlo ampliamente.

## Seguridad
No guardes tokens, contraseñas, keystores ni claves privadas en este repositorio público. La administración autenticada se implementará después mediante backend seguro.
