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

### PROBADO

- `bun bundle:es`: correcto.
- Config Expo móvil en JSON: paquete `com.mauridev.mauritube`.
- Config Expo TV en JSON: paquete `com.mauridev.mauritubetv`, orientación `landscape`.
- `bun test`: 412 tests pasan, 16 se omiten por requerir Supabase local, 0 fallan.
- `git diff --check`: correcto.
- No se ha ejecutado una compilación Android local ni se ha inspeccionado una APK real.

### PENDIENTE

- Proporcionar el logotipo oficial de MauriTube-TV. `assets/images/tv-banner.png` es una copia sin deformar del icono existente y es provisional.
- Resolver la deuda TypeScript existente de NativeWind: `tsc --noEmit` devuelve 633 errores globales de `className` y un test nativo. No aparecen errores nuevos en `lib/github-updates.ts` ni `plugins/withAndroidPlugin.ts`.
- Ejecutar Android CI en GitHub y comprobar APK/AAB reales, package IDs, hashes y manifest.
- Probar instalación, D-pad, foco, reproducción y actualización en Android TV/Google TV real o emulador.
- Crear y configurar los cuatro GitHub Secrets de firma antes de publicar una release estable.
- Añadir interfaz visible para mostrar novedades, descarga, verificación SHA-256 e instalación autorizada. El cliente actual solo detecta y registra la actualización.

### BLOQUEADO

- Push, ejecución de Actions y publicación en GitHub no realizados porque no se ha confirmado una sesión autenticada con permisos de escritura.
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
