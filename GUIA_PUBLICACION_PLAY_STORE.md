# 🚀 Guía Paso a Paso: Compilación y Publicación en Google Play Store

Esta guía detalla el procedimiento completo para compilar el **Android App Bundle (.aab)** de la aplicación `Guía Migraciones Perú` y publicarla exitosamente en **Google Play Console**.

---

## 🛠️ Requisitos Previos en tu Computadora

1. **Node.js 18+** y **npm** (Ya instalado en tu sistema: v24.14.0).
2. **Java JDK 17** (Ya instalado: Temurin OpenJDK 17).
3. **Android Studio** (O Android SDK Command-line Tools) para la compilación de Gradle y emulador.

---

## 📦 PASO 1: Generar el Proyecto Nativo de Android

En la terminal, dentro de la carpeta del proyecto (`c:\Users\Usuario\Desktop\migraciones app`), ejecuta:

```powershell
# 1. Compilar los archivos web de la app
npm run build

# 2. Inicializar la plataforma Android con Capacitor
npx cap add android

# 3. Sincronizar los cambios y assets con Android
npx cap sync
```

> **Nota:** Esto creará una carpeta `android/` en tu proyecto con la estructura nativa completa de Android Studio (Gradle, AndroidManifest.xml, MainActivity.java, drawables, etc.).

---

## 🔑 PASO 2: Generar tu Llave de Firma de Producción (Keystore)

Google Play exige que todas las aplicaciones estén firmadas digitalmente con un archivo Keystore.

Ejecuta el siguiente comando en PowerShell (asegúrate de guardar la contraseña en un lugar seguro):

```powershell
keytool -genkey -v -keystore migraciones-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias migraciones-key
```

* Te solicitará una contraseña (ej. `TuPasswordSegura2026`).
* Te pedirá tu nombre, organización y país (`PE`).
* Se generará el archivo `migraciones-release-key.jks`. Guarda una copia de respaldo de este archivo.

---

## ⚙️ PASO 3: Configurar la Firma en Android

Abre el archivo `android/app/build.gradle` (o ábrelo en Android Studio) y añade la configuración de firma en la sección `android`:

```groovy
android {
    ...
    signingConfigs {
        release {
            storeFile file("../../migraciones-release-key.jks")
            storePassword "TU_CONTRASEÑA"
            keyAlias "migraciones-key"
            keyPassword "TU_CONTRASEÑA"
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

---

## 🏗️ PASO 4: Compilar el Android App Bundle (.aab)

El formato `.aab` es el formato obligatorio exigido por Google Play para publicar apps (optimiza el tamaño de descarga para cada usuario).

Ejecuta en la terminal:

```powershell
# Ingresar al directorio de android y compilar
cd android
.\gradlew bundleRelease
```

Al terminar, tu paquete listo para producción estará ubicado en:
📁 `android/app/build/outputs/bundle/release/app-release.aab`

*(Si deseas generar un `.apk` directo para probarlo manualmente en tu celular, ejecuta `.\gradlew assembleRelease`)*.

---

## 🌐 PASO 5: Subir a Google Play Console

1. Ingresa a [Google Play Console](https://play.google.com/console/) con tu cuenta de desarrollador.
2. Haz clic en **"Crear aplicación"**:
   * **Nombre:** `Guía Migraciones Perú`
   * **Idioma predeterminado:** Español (Perú) - es-PE
   * **Tipo de app:** Aplicación
   * **Gratis o de pago:** Gratis
3. Ve a la sección **"Ficha de Play Store principal"** y copia el contenido del archivo [`PLAY_STORE_LISTING.md`](./PLAY_STORE_LISTING.md):
   * Título, descripción corta (80 car.), descripción larga (4000 car.), icono 512x512 y capturas de pantalla.
4. Completa la sección **"Contenido de la aplicación"**:
   * **Política de Privacidad:** Pega la URL o el texto de la política incluida en la app.
   * **Acceso a la app:** "Todas las funciones están disponibles sin restricciones ni contraseñas".
   * **Anuncios:** "No, mi app no contiene anuncios".
   * **Público objetivo:** A partir de 18 años y familias.
   * **Apps de Gobierno (IMPORTANTE):** Selecciona *"No es una app gubernamental oficial"* e indica que es una guía ciudadana independiente con los enlaces oficiales ya incorporados.
   * **Seguridad de los datos (Data Safety):** Declarar que *NO se recopilan datos de usuario* en servidores externos (los datos se quedan 100% en el dispositivo).
5. Ve a **"Producción"** (o **"Pruebas cerradas / Pruebas internas"**):
   * Haz clic en **"Crear nueva versión"**.
   * Arrastra el archivo `app-release.aab`.
   * Agrega las notas de la versión: *"Versión 1.0.0 inicial con guías de trámites, simulador de multas y directorio de sedes"*.
   * Haz clic en **"Guardar"** y luego en **"Revisar y enviar para aprobación"**.

---

## ⏱️ PASO 6: Aprobación y Lanzamiento

Google suele tardar entre 24 y 72 horas hábiles en revisar y aprobar la versión. Una vez aprobada, ¡tu aplicación estará disponible en la Google Play Store para millones de usuarios!
