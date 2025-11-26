# Generador de Contraseñas Seguras — Análisis de Requisitos

> Documento de análisis completo para el proyecto "Generador de Contraseñas Seguras" (React + Tailwind CSS)

## 0. Resumen ejecutivo

Generador de Contraseñas Seguras — SPA en React + Tailwind. Objetivo: permitir a cualquier usuario crear contraseñas aleatorias y seguras con control granular (longitud, tipos de caracteres, exclusión de ambiguos), mostrar fortaleza, permitir copiar y mantener un historial opcional. La solución propuesta usa APIs seguras (`crypto.getRandomValues`) y prácticas de UX/A11Y modernas.

---

## 1. Análisis de requisitos funcionales

### Funcionalidades esenciales

- Generar contraseña aleatoria segura según configuración.
- Control de longitud (slider o input numérico) con rango configurable (ej. 4–50).
- Opciones de inclusión/exclusión:
  - Mayúsculas (A–Z)
  - Minúsculas (a–z)
  - Números (0–9)
  - Símbolos especiales (lista configurable: `!@#$%^&*()_+-=[]{}|;:,.<>?`)
  - Excluir caracteres ambiguos (`0, O, 1, l, I`, etc.)
- Copiar al portapapeles con feedback visual y manejos de error.
- Indicador visual de fortaleza (barra + puntuación y etiqueta).
- Regeneración automática al cambiar configuración (opcional, toggleable).
- Botón “Generar nueva contraseña”.
- Historial de últimas N contraseñas (opcional, por defecto N = 5): mostrar password truncada, timestamp relativo, botón copiar.
- Exportar historial (CSV / JSON) con confirmación y advertencia.
- Preferencias de tema (dark por defecto, toggle a light).
- Local storage para persistir configuración (no guardar contraseñas por defecto; historial opcional con consentimiento).
- Mensajes de validación y accesibilidad (aria-live para cambios importantes).

### Opciones de personalización requeridas

- Longitud: control slider y campo numérico (mínimo 4, máximo 50 por defecto).
- includeUppercase: boolean
- includeLowercase: boolean
- includeNumbers: boolean
- includeSymbols: boolean
- excludeAmbiguous: boolean

### Extras funcionales (opcionales)

- Guardado cifrado del historial (opt-in).
- Generación por lotes (múltiples contraseñas a la vez).
- Plantillas (presets) para servicios concretos.

---

## 2. Flujo de usuario completo (step-by-step)

### Estado inicial

- Pantalla limpia: título, breve explicación, controles de configuración con valores por defecto (ej. longitud 16, todas las opciones activadas, excluirAmbiguous = false).
- Área de contraseña mostrará un placeholder ("Sin contraseña aún").
- Botón “Generar” habilitado si la configuración es válida.

### Ajustar las opciones

1. Usuario ajusta slider de longitud o escribe un número.
2. Activa/desactiva checkboxes para tipos de caracteres.
3. Marca "excluir ambiguos" si desea.
4. Si la app está en “regenerar automáticamente”, la contraseña se actualiza; sino, se espera al botón "Generar".

### Generar la contraseña

1. Usuario pulsa "Generar nueva contraseña" (o se genera automáticamente).
2. Cliente valida la configuración (al menos un tipo seleccionado).
3. Llama a `generatePassword(config)` que usa `crypto.getRandomValues`.
4. Resultado mostrado en el `PasswordDisplay` con animación (fade-in/slide-up).
5. Se calcula fortaleza: score 0–100 y nivel textual (débil, media, fuerte, muy fuerte).
6. Se añade al historial (si habilitado) con timestamp.

### Copiar o guardar

- El usuario puede pulsar el icono/botón copiar; se intenta usar `navigator.clipboard.writeText`. Si tiene éxito, feedback visual y aria-live. Si falla, fallback: seleccionar texto (select) y mostrar instrucción para Ctrl/Cmd+C.
- Para guardar/exportar: botón que descarga CSV/JSON del historial con confirmación y advertencia de seguridad.

### Generar múltiples contraseñas

- UI: campo “Cantidad” (1–100) visible cuando se activa “Generar múltiples”.
- Al generar N contraseñas, la app mostrará una lista paginada o descargará un archivo con las contraseñas (mostrar advertencia de seguridad).

---

## 3. Casos de uso principales

### CASO 1: Usuario genera contraseña básica
- Contexto: Necesita una contraseña para una cuenta no crítica.
- Acciones:
  1. Abre la app.
  2. Usa valores por defecto (length 12, letras y números activados).
  3. Pulsa "Generar".
  4. Copia la contraseña y la usa.
- Resultado: Contraseña de 12 caracteres compuesta por letras y números; fortaleza estimada.

### CASO 2: Usuario genera contraseña super segura
- Contexto: Necesita contraseña para cuenta crítica.
- Acciones:
  1. Ajusta longitud a 24–32.
  2. Activa mayúsculas, minúsculas, números y símbolos.
  3. Activa "excluir ambiguos".
  4. Pulsa "Generar".
  5. Copia la contraseña y la guarda en su gestor.
- Resultado: Contraseña larga y compleja, score > 90.

### CASO 3: Usuario ajusta configuración personalizada
- Contexto: Un servicio no acepta símbolos o requiere longitud fija.
- Acciones:
  1. Cambia longitud a 10.
  2. Desactiva "símbolos".
  3. Activa "excluir ambiguos".
  4. Pulsa "Generar".
- Resultado: Contraseña de 10 caracteres sin símbolos ni ambiguos; fortaleza calculada y posible advertencia si es baja.

---

## 4. Reglas de negocio

### Longitud mínima/máxima
- Min: 4
- Max: 50 (por defecto). Para longitudes extremas (>200) mostrar advertencia y pedir confirmación.

### Si desactiva todas las opciones
- Mostrar advertencia: "Debe seleccionar al menos un tipo de carácter".
- Deshabilitar el botón "Generar" hasta que la configuración sea válida.

### Cálculo de fortaleza (niveles)
- Score 0–100.
- 0–25: Muy débil
- 26–50: Débil
- 51–75: Media
- 76–90: Fuerte
- 91–100: Muy fuerte

### Algoritmo de generación
- Usar Web Crypto API (`crypto.getRandomValues`).
- Construir pool según opciones; excluir ambiguos cuando corresponda.
- Validar que hay al menos un tipo activo.
- Generar índice aleatorio por cada carácter.

### Validaciones de entrada
- length: entero entre MIN_LENGTH y MAX_LENGTH.
- Al menos una de las opciones de caracteres debe estar activa.
- Límite para generación por lotes (ej. max 1000) con advertencia.

---

## 5. Estructura de datos

### Configuración (config)
```json
{
  "length": 16,
  "includeUppercase": true,
  "includeLowercase": true,
  "includeNumbers": true,
  "includeSymbols": true,
  "excludeAmbiguous": false
}
```

### Contraseña generada (PasswordEntry)
```json
{
  "id": "uuid-v4",
  "password": "Ab3!xY9kLm12",
  "strength": { "score": 78, "level": "fuerte" },
  "timestamp": "2025-11-25T15:30:00Z"
}
```

### Historial
- Array de `PasswordEntry`, mantener hasta N elementos (FIFO).

### Constantes
- `UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'`
- `LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'`
- `NUMBERS = '0123456789'`
- `SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?'`
- `AMBIGUOUS = '0O1lI'`

---

## 6. Análisis de fortaleza

### Criterios
- Longitud (peso 40%).
- Variedad de caracteres/tipos usados (peso 40%).
- Entropía aproximada (peso 20%).

### Fórmula sugerida
1. `LongitudScore = min(length, MAX)/MAX * 40` (MAX = 50)
2. `VariedadScore = (tipos_usados / 4) * 40`
3. `EntropyScore = min((Math.log2(pool_size) * length) / 10, 20)`
4. `Total = LongitudScore + VariedadScore + EntropyScore` (clamp 0–100)

### Map to levels
- 0–25: muy débil
- 26–50: débil
- 51–75: media
- 76–90: fuerte
- 91–100: muy fuerte

Nota: la entropía es estimada; mostrar al usuario que es una guía.

---

## 7. Casos edge (situaciones límite) y mitigación

- Longitud = 0: invalidar y mostrar error (usar min 4).
- Todas las opciones desactivadas: bloquear generación y mostrar advertencia.
- Longitudes extremas (500+): advertencia de rendimiento; pedir confirmación o limitar.
- Browser sin Clipboard API: fallback (select all + instrucción manual) y mensaje.
- Caracteres especiales / encoding: usar ASCII imprimible por defecto; opción avanzada para Unicode con advertencia.
- Accesibilidad: usar `aria-live` para notificaciones.

---

## 8. Recomendaciones

### Seguridad
- Usar Web Crypto (`crypto.getRandomValues`).
- No enviar contraseñas a servidores.
- No guardar contraseñas en localStorage por defecto; si hay historial, pedir consentimiento y advertir.
- Recomendar gestores de contraseñas.

### UX
- Valores por defecto seguros (16 chars, todos los tipos activados).
- Feedback claro al copiar y al error.
- Presets para servicios comunes.

### Accesibilidad
- `label` con `htmlFor`, `aria-label` en iconos, `aria-live` para avisos, enfoque visible `focus:ring-2`.

### Almacenamiento
- Si implementas historial local, considerar cifrado y opt-in.

---

## 9. Datos de ejemplo (10 contraseñas de ejemplo)

> Nota: ejemplos ilustrativos. En producción generar con `crypto.getRandomValues()`.

1. Corta — 8 chars, solo minúsculas
   - Config: length=8, lower=true
   - Ejemplo: `qkpmztrh` — Est. score: 28 (débil)

2. Media — 12 chars, letras + números
   - Config: length=12, lower+upper+numbers
   - Ejemplo: `Ab3kLm9pQw2z` — Est. score: 58 (media)

3. Fuerte — 16 chars, todo incluido
   - Config: length=16, all true
   - Ejemplo: `fA8!kN3#pQ9rT6xZ` — Est. score: 88 (fuerte)

4. Personalizada — 14 chars, sin ambiguos
   - Config: length=14, excludeAmbiguous=true
   - Ejemplo: `Gt8!kN3#pQ9rT6` — Est. score: 80 (fuerte)

5. Passphrase-like — 24 chars, palabras + separators
   - Config: length=24, lower+symbols limited
   - Ejemplo: `correct-horse-battery-7` — Est. score: 75 (media/alta)

6. Solo números — 10 chars
   - Config: length=10, numbers=true
   - Ejemplo: `9403851726` — Est. score: 20 (muy débil)

7. Largo no ambiguo — 20 chars, excludeAmbiguous
   - Config: length=20, all true, excludeAmbiguous=true
   - Ejemplo: `B7!tV9#qLmN4zPxR6sK` — Est. score: 92 (muy fuerte)

8. Símbolos limitados — 12 chars
   - Config: length=12, symbols limited
   - Ejemplo: `Az9!Qw3@Lm6#` — Est. score: 72 (media-fuerte)

9. Largo extremo — 50 chars
   - Config: length=50, all true
   - Ejemplo: (50 chars, truncado) — Est. score: 100 (muy fuerte)

10. Sin mayúsculas — 14 chars
   - Config: length=14, upper=false
   - Ejemplo: `p9!q2r#t6v8s0z` — Est. score: 66 (media-fuerte)

---

## 10. Checklist de validación rápida (QA)

- [ ] Generación usa `crypto.getRandomValues` (no Math.random).
- [ ] Validaciones: length 4–50, al menos un tipo activo.
- [ ] Copiar funciona; fallback si no hay `navigator.clipboard`.
- [ ] Historial guarda hasta N (ej. 5), con timestamps relativos.
- [ ] `calculateStrength` devuelve `score` y `level` coherentes.
- [ ] UI accesible (labels, aria-live, focus states).
- [ ] Dark/light mode funcionando.
- [ ] No contraseñas enviadas a servidor o logs.

---

## 11. Sugerencias de implementación

- No mandar contraseñas en URLs.
- Evitar guardar contraseñas en texto plano en localStorage.
- Exponer presets ("Bank", "Email", "WiFi").
- Escribir tests unitarios para `generatePassword` y `calculateStrength`.

---

## 12. Próximos pasos sugeridos

1. Implementar componentes React y hooks según la arquitectura definida.
2. Escribir tests unitarios para funciones críticas.
3. Añadir e2e tests (Playwright/Cypress) para copiar/validaciones.
4. Revisar accesibilidad con Lighthouse / axe.

---

*Documento generado automáticamente como entrega del análisis solicitado.*
