# Mis XV · Lola — Instrucciones de despliegue

## Qué hay en este proyecto

```
index.html          ← La página de invitación completa
apps-script/
  Code.gs           ← Backend (se pega en Google Apps Script)
assets/
  gallery-1.jpg     ← Fotos de la galería (1 al 6)
  ...
  bg-music.mp3      ← Música de fondo
README.md           ← Este archivo
```

---

## Paso 1 — Preparar la planilla de Google

1. Ir a [sheets.google.com](https://sheets.google.com) y crear una planilla nueva llamada **"Lola XV - Invitados"**
2. Renombrar la Hoja1 a **`Confirmaciones`**
3. En la fila 1, escribir los encabezados: `Timestamp` | `Nombre` | `Asistencia` | `Mensaje`
4. Crear una segunda hoja y llamarla **`Canciones`**
5. En la fila 1 de Canciones: `Timestamp` | `Nombre` | `Canción` | `Artista` | `Link`
6. Copiar el **ID de la planilla** de la URL (la parte entre `/d/` y `/edit`)

---

## Paso 2 — Deployar el Apps Script

1. Desde la planilla: **Extensiones → Apps Script**
2. Borrar el código que viene por defecto
3. Copiar y pegar el contenido de `apps-script/Code.gs`
4. Reemplazar `REPLACE_CON_ID_DE_SPREADSHEET` con el ID copiado en el paso anterior
5. Guardar (Ctrl+S)
6. Hacer click en **Deploy → New deployment**
7. Click en el engranaje ⚙ junto a "Type" y elegir **Web app**
8. Configurar:
   - Execute as: **Me**
   - Who has access: **Anyone**
9. Click en **Deploy**
10. Autorizar la app (click "Advanced" → "Go to [nombre] (unsafe)" → Allow)
11. Copiar la **URL del deployment** (empieza con `https://script.google.com/macros/s/...`)

---

## Paso 3 — Configurar index.html

1. Abrir `index.html` en un editor de texto
2. Buscar `REPLACE_CON_URL_DE_APPS_SCRIPT` y reemplazarlo con la URL del paso anterior
3. Buscar `lola.quince.mp` en la sección de regalos y reemplazarlo con el alias real

### Personalización adicional (buscar con Ctrl+F `REPLACE:`)

| Qué buscar | Qué hacer |
|---|---|
| `REPLACE: Si hay ceremonia` | Descomentar y completar si hay misa o ceremonia civil |
| `REPLACE: Agregar nota si hay colores` | Descomentar y escribir la nota de vestimenta si hace falta |
| `REPLACE: Ajustar fecha límite` | Cambiar la fecha límite de confirmación (ej: 18 de Abril) |
| `REPLACE: Pegar aquí el código de embed de Google Maps` | Ver instrucciones de mapa abajo |
| `REPLACE: Reemplazar con el alias real` | Ya está en el paso anterior |
| `REPLACE: Reemplazar assets/bg-music.mp3` | Agregar archivo de música en la carpeta assets |

### Cómo actualizar el mapa

1. Ir a [Google Maps](https://maps.google.com)
2. Buscar: **Jano's Hipódromo La Plata**
3. Click en **Compartir** → **Insertar un mapa**
4. Copiar el código `<iframe ...>`
5. En `index.html`, reemplazar el `<iframe>` dentro de `.map-frame` con el nuevo

---

## Paso 4 — Agregar fotos

Colocar las fotos en la carpeta `assets/` con estos nombres exactos:

```
assets/gallery-1.jpg
assets/gallery-2.jpg
assets/gallery-3.jpg
assets/gallery-4.jpg
assets/gallery-5.jpg
assets/gallery-6.jpg
```

Recomendado: comprimir las fotos antes de subir para que la página cargue rápido.
Herramienta gratuita: [squoosh.app](https://squoosh.app) → bajar la calidad a ~75% y que no superen 300KB cada una.

### Agregar música de fondo

Colocar el archivo de audio en:
```
assets/bg-music.mp3
```

---

## Paso 5 — Publicar en GitHub Pages

1. Crear cuenta en [github.com](https://github.com) si no tenés
2. Crear un repositorio público nuevo (ej: `lola-xv`)
3. Subir todos los archivos:
   - Click en "uploading an existing file"
   - Arrastrá y soltá `index.html` y la carpeta `assets/`
   - Click en "Commit changes"
4. Ir a **Settings → Pages**
5. En "Source": elegir `main` branch, carpeta `/ (root)`
6. Click en **Save**
7. En 2-3 minutos el sitio estará en: `https://[tu-usuario].github.io/lola-xv`

---

## Cómo ver quién confirmó

1. Abrir la planilla **"Lola XV - Invitados"** en Google Sheets
2. La hoja **Confirmaciones** muestra cada RSVP en tiempo real
3. La hoja **Canciones** muestra cada sugerencia de música
4. Podés compartirla con familiares: click en el botón "Compartir" → ingresar su email

---

## Verificación antes de distribuir

- [ ] Abrir la URL en el celular y en la computadora
- [ ] Enviar un RSVP de prueba → verificar que aparece en la hoja "Confirmaciones"
- [ ] Enviar una sugerencia de música → verificar en hoja "Canciones"
- [ ] Verificar que el countdown apunta al 3 de Mayo
- [ ] Verificar que el link "Agregar al calendario" abre correctamente
- [ ] Probar el reproductor de música (si cargaste el archivo)
- [ ] Compartir con un familiar para feedback antes de enviar masivamente
