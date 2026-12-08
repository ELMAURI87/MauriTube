# MauriTube-TV

Aplicación Android basada en el código existente de NouTube para reproducir YouTube y YouTube Music sin anuncios, con reproducción en segundo plano y herramientas de biblioteca, historial, descargas, RSS, Live Chat, audio original y personalización mediante CSS.

Este repositorio mantiene dos paquetes Android que pueden instalarse simultáneamente:

- **MauriTube-TV Mobile:** `com.mauridev.mauritube`
- **MauriTube-TV Android TV:** `com.mauridev.mauritubetv`

La variante TV usa orientación horizontal, launcher Leanback y configuración preparada para navegación con mando. La interfaz completa con D-pad y la instalación en un dispositivo Android TV deben validarse en un emulador o televisor real antes de declarar compatibilidad final.

## Descargas

Las versiones se publican en [GitHub Releases](https://github.com/ELMAURI87/MauriTube/releases/latest). Los APK previstos son `MauriTube-TV-Mobile.apk` y `MauriTube-TV-AndroidTV.apk`. Cada release incluye AAB, notas y `checksums.sha256`.

## Compilación local

Instala Node.js 22, Bun, Java 17 y el Android SDK compatible con Expo. Después ejecuta:

```bash
bun install --frozen-lockfile
bun bundle:es
MAURITUBE_TARGET=mobile bunx expo prebuild -p android --clean --no-install
(cd android && ./gradlew assembleFullRelease)

MAURITUBE_TARGET=tv bunx expo prebuild -p android --clean --no-install
(cd android && ./gradlew assembleFullRelease)
```

`MAURITUBE_TARGET=mobile` usa `com.mauridev.mauritube`. `MAURITUBE_TARGET=tv` usa `com.mauridev.mauritubetv` y activa el launcher Android TV.

## GitHub Actions

- `android-validation.yml` ejecuta TypeScript, lint, tests y valida los dos paquetes.
- `android-build.yml` compila APK/AAB sin firma de producción y conserva los artefactos de prueba.
- `android-release.yml` publica solo al usar una etiqueta `v*` o una ejecución manual autorizada.

La publicación estable se detiene si faltan los secretos de firma. No se suben APK al historial Git.

## Firma de producción

Genera una única clave estable y guárdala fuera del repositorio:

```bash
keytool -genkeypair -v -keystore mauritube-release.keystore \
  -alias mauritube -keyalg RSA -keysize 4096 -validity 10000
base64 -w 0 mauritube-release.keystore > mauritube-release.keystore.base64
```

Configura estos secretos en `Settings > Secrets and variables > Actions` del repositorio:

- `KEYSTORE_BASE64`
- `KEYSTORE_PASSWORD`
- `KEY_ALIAS`
- `KEY_PASSWORD`

Nunca guardes el keystore, las contraseñas ni tokens en Git. La misma clave debe conservarse para actualizar cada paquete en futuras releases.

## Actualizaciones

La aplicación consulta de forma no bloqueante `https://api.github.com/repos/ELMAURI87/MauriTube/releases/latest` y selecciona el APK según el paquete instalado. Si GitHub no responde, el inicio de la aplicación continúa. La instalación final debe respetar la autorización de Android y verificar la firma del paquete.

## Licencias y atribuciones

El código conserva la licencia y las atribuciones del proyecto de origen. Las dependencias y sus avisos siguen siendo responsabilidad de la distribución modificada. Revisa `LICENSE` y los avisos incluidos antes de redistribuir.

## Estado de esta adaptación

La configuración dual de paquetes, el launcher TV, el cliente inicial de releases y los workflows están preparados. El logotipo oficial de MauriTube-TV aún no se ha proporcionado; por eso los recursos gráficos actuales se conservan y el banner TV usa una copia sin deformar del icono existente como recurso provisional. La instalación, navegación completa con mando, reproducción y actualización en dispositivo real quedan pendientes de ejecutar.
