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
