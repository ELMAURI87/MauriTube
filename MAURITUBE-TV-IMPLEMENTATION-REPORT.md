# Informe de implementación de MauriTube-TV

La rama `mauritube-custom` fue auditada desde el commit `6994de873bd969595fd7d406af9b5e9a0216c748`. Se creó el respaldo local `backup/pre-mauritube-tv-20261208` y la etiqueta `audit-pre-mauritube-tv-20261208` antes de editar.

## Cambios aplicados

La configuración Expo conserva la arquitectura existente y ahora genera dos paquetes Android según `MAURITUBE_TARGET`. La versión móvil usa `com.mauridev.mauritube`. La versión Android TV usa `com.mauridev.mauritubetv`. Ambas comparten el código actual, por lo que pueden instalarse simultáneamente cuando el sistema lo permita.

El plugin Android añade para TV la orientación horizontal, el launcher Leanback, la categoría `LEANBACK_LAUNCHER`, la declaración opcional de Android TV y la ausencia de requisito de pantalla táctil. El build release admite un keystore estable mediante propiedades inyectadas por GitHub Actions y genera un APK universal por destino.

Se añadieron tres workflows. La validación ejecuta bundle, lint, tests y comprobaciones de los dos paquetes. El build manual produce artefactos sin firma de producción. El release se activa con etiquetas `v*` o manualmente, exige los cuatro secretos de firma, construye APK y AAB, calcula `checksums.sha256` y publica los assets en GitHub Releases.

Se incorporó un cliente inicial de actualizaciones. Consulta únicamente la API de GitHub del repositorio `ELMAURI87/MauriTube`, elige `MauriTube-TV-Mobile.apk` o `MauriTube-TV-AndroidTV.apk` según el paquete y no bloquea el arranque si la red falla. La interfaz visible de descarga, verificación SHA-256 e instalación autorizada todavía debe completarse.

## Validación ejecutada

`bun bundle:es` terminó correctamente. La configuración Expo produjo los dos paquetes esperados y la variante TV quedó en orientación horizontal. La suite ejecutó 428 tests: 412 pasaron, 16 fueron omitidos porque requieren Supabase local y ninguno falló.

El chequeo TypeScript global no pasa porque la rama ya contiene 633 errores relacionados principalmente con `className` de NativeWind y tipos de React Native. Los errores señalados en `app/_layout.tsx` pertenecen al mismo problema global existente. No se encontraron errores nuevos en `lib/github-updates.ts` ni en `plugins/withAndroidPlugin.ts`.

No se ha ejecutado todavía una compilación Gradle local, no se ha inspeccionado una APK real y no se ha probado la navegación con D-pad en un dispositivo o emulador Android TV. Esas pruebas quedan pendientes y no se declaran superadas.

## Intervención necesaria

Debe proporcionarse el logotipo oficial. Mientras tanto, `assets/images/tv-banner.png` es una copia sin deformar del icono existente y solo sirve como recurso provisional.

También deben configurarse en GitHub los secretos `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` y `KEY_PASSWORD`. La misma clave debe conservarse para actualizar cada paquete en futuras releases.

La subida de la rama, la ejecución de GitHub Actions y la publicación de APK no se realizaron porque no se confirmó una sesión autenticada con permisos de escritura. El código y los workflows quedan preparados para esa ejecución.
