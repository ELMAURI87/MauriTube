# Informe de implementación de MauriTube-TV

La rama `mauritube-custom` fue auditada desde el commit `6994de873bd969595fd7d406af9b5e9a0216c748`. Se creó el respaldo local `backup/pre-mauritube-tv-20261208` y la etiqueta `audit-pre-mauritube-tv-20261208` antes de editar.

## Cambios aplicados

La configuración Expo conserva la arquitectura existente y ahora genera dos paquetes Android según `MAURITUBE_TARGET`. La versión móvil usa `com.mauridev.mauritube`. La versión Android TV usa `com.mauridev.mauritubetv`. Ambas comparten el código actual, por lo que pueden instalarse simultáneamente cuando el sistema lo permita.

El plugin Android añade para TV la orientación horizontal, el launcher Leanback, la categoría `LEANBACK_LAUNCHER`, la declaración opcional de Android TV y la ausencia de requisito de pantalla táctil. El build release admite un keystore estable mediante propiedades inyectadas por GitHub Actions y genera un APK universal por destino.

Se añadieron tres workflows. La validación ejecuta bundle, lint, tests y comprobaciones de los dos paquetes. El build manual produce artefactos sin firma de producción. El release se activa con etiquetas `v*` o manualmente, exige los cuatro secretos de firma, construye APK y AAB, calcula `checksums.sha256` y publica los assets en GitHub Releases.

Se incorporó un cliente inicial de actualizaciones. Consulta únicamente la API de GitHub del repositorio `ELMAURI87/MauriTube`, elige `MauriTube-TV-Mobile.apk` o `MauriTube-TV-AndroidTV.apk` según el paquete y no bloquea el arranque si la red falla. La interfaz visible de descarga, verificación SHA-256 e instalación autorizada todavía debe completarse.

Las imágenes oficiales se conservaron en `assets/images/branding/` en sus dimensiones originales y se convirtieron a PNG sin cambiar la relación de aspecto. La imagen cuadrada se aplica a `icon.png`, `adaptive-icon.png`, `monochrome-icon.png` y `splash-icon.png`. La imagen horizontal se aplica a `tv-banner.png` y aparece como cabecera del menú Android compartido por móvil y TV mediante `contentFit="contain"`.

Como la clave original no estaba disponible, se creó una nueva identidad de firma para esta base. El keystore se conserva fuera del repositorio en `/home/ubuntu/work/MauriTube-signing-20261209/`. Las APK del build CI se firmaron localmente con esa clave y no se incluyó ningún secreto en Git.

## Validación ejecutada

`bun bundle:es` terminó correctamente en la validación previa. Tras aplicar el branding, la configuración Expo produjo los dos paquetes esperados y la variante TV quedó en orientación horizontal. La suite ejecutó 428 tests: 412 pasaron, 16 fueron omitidos porque requieren Supabase local y ninguno falló. `git diff --check` también terminó correctamente.

Las APK firmadas verifican los esquemas v2 y v3. La móvil usa `com.mauridev.mauritube`, versionCode `8801` y SHA-256 `b2ec4cd824aa015845860d9b3b5be7327dc49f2a824c824f60a4e532113000ac`. La de TV usa `com.mauridev.mauritubetv`, versionCode `8802` y SHA-256 `aaf1bbeaf03ff002aa8a34b8d8caf817d588116ba8bb4d56581d9443fcca0f82`.

El chequeo TypeScript global no pasa porque la rama ya contiene 633 errores relacionados principalmente con `className` de NativeWind y tipos de React Native. Los errores señalados en `app/_layout.tsx` pertenecen al mismo problema global existente. No se encontraron errores nuevos en `lib/github-updates.ts` ni en `plugins/withAndroidPlugin.ts`.

No se ha ejecutado todavía una compilación Gradle local, no se ha inspeccionado una APK real y no se ha probado la navegación con D-pad en un dispositivo o emulador Android TV. Esas pruebas quedan pendientes y no se declaran superadas.

## Pendientes de release

También deben configurarse en GitHub los secretos `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` y `KEY_PASSWORD`. La misma clave debe conservarse para actualizar cada paquete en futuras releases.

La firma de producción requiere configurar en GitHub los cuatro secretos indicados. No se publicará una release estable hasta inspeccionar los APK firmados y probar instalación, foco, navegación D-pad y reproducción en Android y Android TV reales o emulados.

Las futuras versiones deben firmarse con `mauritube-tv-release.jks`; cambiar de keystore impedirá actualizar estas instalaciones.
