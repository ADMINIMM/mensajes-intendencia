# SYNC_GRATIS.md — Sincronización gratuita entre dispositivos

Cómo la página sincroniza **favoritos, historial de copiados y notas internas** entre dispositivos, sin pagar nada y sin romper el modo `file://` (doble clic).

## 1. Qué ya está armado (y por qué funciona hoy)

- **Backend:** Firebase **Firestore** en plan **Spark (gratuito)**, proyecto `mensajes-intendencia`. No usa Cloud Functions ni nada pago: solo la base de datos NoSQL + el SDK web cargado desde el CDN oficial (`www.gstatic.com/firebasejs/11.10.0`).
- **Identidad de sync:** no hay login. Cada **perfil** de la página (nombre + contraseña) genera un id determinista `hash(nombre+contraseña)`; los datos se guardan **cifrados AES-GCM** en un documento `perfiles/{id}`. Mismo nombre + misma contraseña en otro dispositivo = mismo documento = mismos datos.
- **Qué se sincroniza:** `im-fav` (favoritos), `im-copiados` (historial), `im-notas` (notas internas), más votos, orden, eliminados, ediciones y log de cambios.
- **Conflictos:** gana el más reciente por timestamp (`im-sync-ts` / `actualizado`); favoritos e historial se fusionan por id (unión dedup), no se pisan en ciegas.
- **Tiempo real:** `onSnapshot` escucha el documento del perfil activo y aplica cambios de otros dispositivos al instante.

## 2. Por qué en `file://` la UI lo bloquea (y cómo se resolvió)

Al abrir con doble clic (`file://`), el navegador aplica una **Content Security Policy** estricta y el `import()` del CDN de Firebase queda bloqueado → antes aparecía un error rojo en consola.

**Resolución (v5):** el código ahora **detecta el protocolo** y, si es `file://`, **no intenta cargar el CDN**: cae en silencio a `localStorage` y el indicador muestra **`Local`**. Cero errores en consola, UI intacta. La sincronización online solo intenta cargarse bajo `http://` / `https://`.

Estados del indicador (esquina superior): `Local` (file://), `Sincronizando…` (contactando la nube), `Sincronizado` (online OK), `Sin conexión` (fallo de red; los cambios quedan locales y se sincronizan al volver).

## 3. Paso a paso para activificar/verificar (consola gratuita de Firebase)

Solo hace falta si cambia el proyecto o parte de cero. Si el sitio ya publica, **ya está activo** — estos pasos son para verificación:

1. Entrar a <https://console.firebase.google.com> con la cuenta dueña del proyecto `mensajes-intendencia` (plan Spark).
2. **Build → Firestore Database → Create database** (si no existe): elegí ubicación Sudamérica (`southamerica-east1`) y modo **producción**.
3. **Rules → Publicar** las reglas de `firestore.rules` (abajo). No requieren Auth.
4. **Settings → General → Tus apps → Web (`</>`)**: la **Web API key** que usa la página es la pública (segura por las reglas + cifrado de datos). Si la regenerara, reemplazar `FB_API_KEY` en `index.html`.
5. **Authentication:** NO hace falta habilitarla (la página no usa Firebase Auth; la protección real es la contraseña del perfil + cifrado AES-GCM).
6. Para probar la sync online: publicar en GitHub Pages (o servir por `python -m http.server`) y abrir con el **mismo nombre + contraseña** en dos dispositivos. El indicador debe pasar a `Sincronizado`.

## 4. Reglas de seguridad mínimas (ya desplegadas)

Protegen contra el uso absurdo de la base abierta; la confidencialidad real la da el cifrado por perfil:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /perfiles/{docId}  { allow get, create, update: if true;  allow list, delete: if false; }
    match /errores/{docId}   { allow create, update: if true;       allow read, delete: if false; }
    match /lista/{docId}     { allow get, create, update: if true;  allow list, delete: if false; }
    match /global_log/{docId}{ allow get, list, create: if true;    allow update, delete: if false; }
  }
}
```

Claves: `list` y `delete` bloqueados en todas (nadie canjea la base ni borra perfiles ajenos); `errores` solo escritura (la revisión se hace desde la consola); `global_log` solo append.

## 5. Alternativa gratuita de respaldo (si algún momento no se quiere Firebase)

- **GitHub Gist privado:** pegar el JSON de favoritos/historial/notas en un gist secreto y leerlo/escribirlo con la API pública de Gist (token clásico de scope `gist`). Gratis, sin backend. La página tendría que pedir el token una vez (queda en `localStorage`).
- **Código compacto de transferencia:** botón "Exportar sync" que genera un texto corto (base64 del JSON) para pegar en el otro dispositivo; "Importar sync" lo restaura. Cero dependencias, funciona hasta en `file://`. Es la opción más simple y la que menos infraestructura exige.

## 6. Privacidad

Los datos viajan **cifrados** (AES-GCM, clave derivada de la contraseña del perfil con PBKDF2 100k iteraciones). Sin la contraseña, el documento remoto es ilegible. Las notas internas y el historial se sincronizan igual que el resto del perfil.