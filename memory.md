# MauriTube-TV project memory

## Estado al 2026-12-08

### TERMINADO

- Auditoría inicial de `mauritube-custom` en commit `6994de873bd969595fd7d406af9b5e9a0216c748`.
- Respaldo local creado como rama `backup/pre-mauritube-tv-20261208` y etiqueta `audit-pre-mauritube-tv-20261208`.
- Identidad visible Expo cambiada a `MauriTube-TV`, slug `mauritube-tv` y esquema `mauritubetv`.
- Configuración dual Android mediante `MAURITUBE_TARGET`: móvil `com.mauridev.mauritube` y TV `com.mauridev.mauritubetv`.
- Plugin Expo preparado para launcher Leanback, `LEANBACK_LAUNCHER`, orientación horizontal, banner y ausencia de dependencia táctil en TV.
- Cliente inicial de comprobación de releases limitado a `api.github.com/repos/ELMAURI87/MauriTube/releases/latest`.
- Workflows creados: `.github/workflows/android-validation.yml`, `.github/workflows/android-build.yml` y `.github/workflows/android-release.yml`.
- Firma de producción conectada a `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` y `KEY_PASSWORD`. La release falla si faltan.
- README actualizado con instalación, compilación, releases, firma y estado real.
- Branding oficial aplicado sin deformación: la imagen cuadrada se usa en icono, adaptive icon, monocromo y splash; la imagen horizontal se usa como banner TV y cabecera del menú Android.
- Cabecera horizontal integrada en `components/menu/NouMenu.android.tsx`, el menú modal Android compartido por móvil y Android TV. La imagen es no interactiva y se muestra con `contentFit="contain"`.
- Nueva identidad de firma creada fuera del repositorio en `/home/ubuntu/work/MauriTube-signing-20261209/`. El keystore `mauritube-tv-release.jks` debe conservarse para todas las actualizaciones posteriores de esta base.

### PROBADO

- `bun bundle:es`: correcto.
- Config Expo móvil en JSON: paquete `com.mauridev.mauritube`.
- Config Expo TV en JSON: paquete `com.mauridev.mauritubetv`, orientación `landscape`.
- `bun test`: 412 tests pasan, 16 se omiten por requerir Supabase local, 0 fallan.
- `npx --yes bun test`: 412 tests pasan, 16 se omiten por requerir Supabase local, 0 fallan.
- Config Expo móvil y TV validada tras el cambio de recursos; TV conserva `com.mauridev.mauritubetv`, orientación `landscape` y `tv-banner.png`.
- Recursos comprobados: logo cuadrado `1600x1600` y wordmark horizontal `2736x912` con relación `3:1`; `git diff --check` correcto.
- APK móvil y TV firmadas con la nueva identidad mediante `apksigner`; ambas verifican los esquemas v2 y v3.
- APK móvil: package `com.mauridev.mauritube`, versionCode `8801`, SHA-256 `b2ec4cd824aa015845860d9b3b5be7327dc49f2a824c824f60a4e532113000ac`.
- APK TV: package `com.mauridev.mauritubetv`, versionCode `8802`, SHA-256 `aaf1bbeaf03ff002aa8a34b8d8caf817d588116ba8bb4d56581d9443fcca0f82`.
- `git diff --check`: correcto.
- No se ha ejecutado una compilación Android local ni se ha inspeccionado una APK real.

### PENDIENTE

- Resolver la deuda TypeScript existente de NativeWind: `tsc --noEmit` devuelve 633 errores globales de `className` y un test nativo. No aparecen errores nuevos en `lib/github-updates.ts` ni `plugins/withAndroidPlugin.ts`.
- Ejecutar Android CI en GitHub y comprobar APK/AAB reales, package IDs, hashes y manifest.
- Probar instalación, D-pad, foco, reproducción y actualización en Android TV/Google TV real o emulador.
- Crear y configurar los cuatro GitHub Secrets de firma antes de publicar una release estable.
- Añadir interfaz visible para mostrar novedades, descarga, verificación SHA-256 e instalación autorizada. El cliente actual solo detecta y registra la actualización.

### BLOQUEADO

- No se debe afirmar compatibilidad TV ni actualización instalada hasta probarlas en Android real.

## Comandos reales

- `git clone --branch mauritube-custom --single-branch https://github.com/ELMAURI87/MauriTube.git`
- `bun link`
- `bun install --frozen-lockfile`
- `bun bundle:es`
- `MAURITUBE_TARGET=mobile bunx expo config --type public --json`
- `MAURITUBE_TARGET=tv bunx expo config --type public --json`
- `bunx tsc --noEmit`
- `bun test`
- `git diff --check`


## Hito de navegación D-pad Android TV — 2026-12-09

### TERMINADO

- Realce de foco reutilizable en `components/button/NouButton.tsx`: borde turquesa, fondo/escala/elevación moderados, `focusable`, rol de botón, estado de accesibilidad y opción `hasTVPreferredFocus`.
- `components/picker/Segmented.tsx` ahora conserva la opción enfocada y la distingue visualmente con borde y fondo de contraste.
- Los fondos de `BaseModal`, `BaseCenterModal` y del menú Android dejan de ser enfocables para que el mando no se quede en el backdrop.
- Las opciones de `NouMenu.android.tsx` muestran realce de foco, son accesibles como `menuitem` y omiten controles deshabilitados.
- El acceso nativo a `Login NouTube` en `SettingsModalTabSync.tsx` se convirtió en `NouButton` enfocable y con foco preferente en Android; la versión web conserva el enlace original.

### PROBADO

- `git diff --check`: correcto.
- `npx expo lint`: correcto, sin salida de errores.
- Configuración de estilos y cambios inspeccionados; no se añadieron secretos ni keystores.

### PENDIENTE

- `bun test` y `bun run lint` no pudieron ejecutarse en este entorno porque `bun` no está instalado; `npx expo lint` sí terminó correctamente.
- `npx tsc --noEmit` sigue bloqueado por la deuda previa de NativeWind (637 errores globales, principalmente `className`); no se considera una validación limpia.
- Compilar APK universal de móvil y TV mediante GitHub Actions, inspeccionarlas y probar físicamente la navegación D-pad, selector, menú e inicio de sesión en TV real.


## Build universal con foco D-pad — 2026-12-09

- Commit de foco: `2207d59`; commit de CI universal: `40d3ab4`, ambos subidos a `mauritube-custom`.
- Validación GitHub correcta: run `48202860622`.
- Compilación GitHub correcta: run `48202864542`; el workflow ahora exige una ruta/nombre universal y falla si solo encuentra una variante ABI.
- APK universal móvil firmada con el mismo keystore estable: `/home/ubuntu/work/MauriTube-signing-20261209/MauriTube-TV-mobile-universal-focus-signed.apk`; package `com.mauridev.mauritube`, versionName `0.7.8`, versionCode `88`, ABIs `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`, SHA-256 `00c333f18fd24b1d398c83a5b6e9ba6e1b14d4e31012e820e3eed5e88fd104c8`.
- APK universal Android TV firmada con el mismo keystore estable: `/home/ubuntu/work/MauriTube-signing-20261209/MauriTube-TV-androidtv-universal-focus-signed.apk`; package `com.mauridev.mauritubetv`, versionName `0.7.8`, versionCode `88`, ABIs `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`, SHA-256 `267759af0d45163358d671aa0d7f04d961fff33b2438996dc7c877636c4656ce`.
- Ambas APK verifican firma APK v2 y v3 con `apksigner`; checksums guardados en `MauriTube-signing-20261209/SHA256SUMS-focus-universal.txt`.
- La instalación y la mejora visual del foco en TV física siguen pendientes de prueba por el usuario; no se declara prueba física desde este entorno.
