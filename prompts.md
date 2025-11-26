# Prompts para Sistema Generador de Contraseñas (React + Tailwind)

# PROMPT 1: FASE DE ANÁLISIS
Necesito ayuda para analizar los requisitos de un generador de contraseñas seguras.

CONTEXTO DEL PROYECTO:
- Nombre: Generador de Contraseñas Seguras
- Objetivo: Crear contraseñas aleatorias y seguras para usuarios
- Usuario objetivo: Cualquier persona que necesite contraseñas seguras
- Plataforma: Web (React + Tailwind CSS)
- Tipo: Single Page Application (SPA) sin backend

Por favor, genera un análisis completo que incluya:

1. ANÁLISIS DE REQUISITOS FUNCIONALES:
   - Lista de todas las funcionalidades esenciales
   - Opciones de personalización que debe ofrecer:
     * Longitud de contraseña (mínimo-máximo)
     * Incluir mayúsculas (A-Z)
     * Incluir minúsculas (a-z)
     * Incluir números (0-9)
     * Incluir símbolos especiales (!@#$%^&*)
     * Excluir caracteres ambiguos (0, O, l, 1, etc.)
   - Funcionalidad de copiar al portapapeles
   - Indicador de fortaleza de contraseña
   - Historial de contraseñas generadas (opcional)
   - Exportar contraseñas (opcional)
   
2. FLUJO DE USUARIO COMPLETO:
   Paso a paso desde que abre la app hasta que obtiene su contraseña:
   - Estado inicial de la aplicación
   - Cómo ajusta las opciones
   - Cómo genera la contraseña
   - Cómo la copia o guarda
   - Cómo genera múltiples contraseñas

3. CASOS DE USO PRINCIPALES:
   CASO 1: Usuario genera contraseña básica
   - Contexto: [descripción]
   - Acciones: [pasos]
   - Resultado: [qué obtiene]
   
   CASO 2: Usuario genera contraseña super segura
   - Contexto: [descripción]
   - Acciones: [pasos]
   - Resultado: [qué obtiene]
   
   CASO 3: Usuario ajusta configuración personalizada
   - Contexto: [descripción]
   - Acciones: [pasos]
   - Resultado: [qué obtiene]

4. REGLAS DE NEGOCIO:
   - Longitud mínima y máxima de contraseña (ej: 4-50 caracteres)
   - ¿Qué pasa si desactiva todas las opciones?
   - Cálculo de fortaleza (débil, media, fuerte, muy fuerte)
   - Algoritmo de generación (random seguro)
   - Validaciones de entrada del usuario

5. ESTRUCTURA DE DATOS:
   Define la estructura para:
   - Configuración de generación: {
       length: number,
       includeUppercase: boolean,
       includeLowercase: boolean,
       includeNumbers: boolean,
       includeSymbols: boolean,
       excludeAmbiguous: boolean
     }
   - Contraseña generada: { password, strength, timestamp }
   - Historial (si aplica)

6. ANÁLISIS DE FORTALEZA:
   Criterios para calcular qué tan segura es una contraseña:
   - Longitud
   - Variedad de caracteres
   - Entropía
   - Puntuación de 0-100 o categorías

7. CASOS EDGE (situaciones límite):
   - Usuario solicita longitud de 0 caracteres
   - Usuario desactiva todos los tipos de caracteres
   - Usuario solicita contraseña extremadamente larga (500+ caracteres)
   - Navegador no soporta Clipboard API
   - Caracteres especiales en diferentes idiomas/teclados

8. RECOMENDACIONES:
   - Mejores prácticas de seguridad
   - Sugerencias de UX
   - Consideraciones de accesibilidad
   - Advertencias sobre almacenamiento seguro

9. DATOS DE EJEMPLO:
   Genera 10 ejemplos de contraseñas con diferentes configuraciones:
   - Contraseña corta (8 caracteres, solo letras)
   - Contraseña media (12 caracteres, letras + números)
   - Contraseña fuerte (16 caracteres, todo incluido)
   - Contraseña personalizada (sin símbolos ambiguos)
   - Etc.

Por favor, proporciona un análisis detallado y profesional.

## PROMPT 2: FASE DE DISEÑO

Basándome en el análisis de requisitos, necesito diseñar la interfaz 
de un generador de contraseñas con React y Tailwind CSS.

INFORMACIÓN DEL PROYECTO:
- Nombre: Generador de Contraseñas Seguras
- Stack: React + Tailwind CSS (componentes funcionales con hooks)
- Estilo deseado: Moderno, limpio, enfocado en seguridad
- Tema: Dark mode por defecto (con opción de light mode)
- Audiencia: Usuarios técnicos y no técnicos

Por favor, proporciona:

1. ARQUITECTURA DE COMPONENTES REACT:
   Lista de componentes necesarios con sus responsabilidades:
   
   - App (componente principal)
   - PasswordDisplay (mostrar contraseña generada)
   - PasswordGenerator (lógica de generación)
   - ConfigPanel (panel de opciones)
   - LengthSlider (control de longitud)
   - CharacterCheckboxes (opciones de caracteres)
   - StrengthMeter (indicador visual de fortaleza)
   - CopyButton (botón copiar al portapapeles)
   - GenerateButton (botón generar nueva)
   - PasswordHistory (historial opcional)
   
   Para cada componente indica:
   - Props que recibe
   - Estado interno (si tiene)
   - Eventos que emite

2. ESTRUCTURA DE ESTADO (useState/useReducer):
   Define qué estado global necesita la app:
```javascript
   // Ejemplo de estructura
   const [config, setConfig] = useState({...})
   const [password, setPassword] = useState('')
   const [strength, setStrength] = useState(0)
   const [history, setHistory] = useState([])
   const [copied, setCopied] = useState(false)
```

3. WIREFRAMES TEXTUALES DETALLADOS:
   
   PANTALLA PRINCIPAL:
   ┌─────────────────────────────────────────────────────────┐
   │  🔐 Generador de Contraseñas              [🌙 tema]    │
   ├─────────────────────────────────────────────────────────┤
   │                                                          │
   │  ┌──────────────────────────────────────────────────┐  │
   │  │  [contraseña generada aquí]          [📋 Copiar] │  │
   │  └──────────────────────────────────────────────────┘  │
   │                                                          │
   │  ┌─────────────────────────────────────────────────┐   │
   │  │ ████████░░░░░░░░░░░░  Fuerte (75/100)          │   │
   │  └─────────────────────────────────────────────────┘   │
   │                                                          │
   │  Longitud: 16  [────●────────────]  4 - 50             │
   │                                                          │
   │  ☑ Mayúsculas (A-Z)                                    │
   │  ☑ Minúsculas (a-z)                                    │
   │  ☑ Números (0-9)                                       │
   │  ☑ Símbolos (!@#$%)                                    │
   │  ☐ Excluir ambiguos (0,O,l,1)                          │
   │                                                          │
   │        [🔄 Generar Nueva Contraseña]                   │
   │                                                          │
   │  Historial reciente (opcional):                         │
   │  • hG8!kL2pQ9... (hace 2 min) [📋]                     │
   │  • xT3$mN7wZ1... (hace 5 min) [📋]                     │
   └─────────────────────────────────────────────────────────┘
   
   Describe cada sección en detalle:
   - Posición y tamaño relativo
   - Comportamiento responsive
   - Interacciones

4. SISTEMA DE DISEÑO CON TAILWIND:
   
   A. PALETA DE COLORES (con clases Tailwind):
   
   DARK MODE (default):
   - Background principal: bg-gray-900
   - Background secundario: bg-gray-800
   - Texto principal: text-gray-100
   - Texto secundario: text-gray-400
   - Acento primario: bg-blue-600, hover:bg-blue-700
   - Acento secundario: bg-purple-600
   - Éxito (copiar): bg-green-500
   - Advertencia (débil): bg-yellow-500
   - Error: bg-red-500
   - Bordes: border-gray-700
   
   LIGHT MODE:
   - Background principal: bg-white
   - Background secundario: bg-gray-50
   - [Completa el resto]
   
   B. INDICADOR DE FORTALEZA (colores):
   - Muy débil (0-25): bg-red-500 text-red-700
   - Débil (26-50): bg-orange-500 text-orange-700
   - Media (51-75): bg-yellow-500 text-yellow-700
   - Fuerte (76-90): bg-green-500 text-green-700
   - Muy fuerte (91-100): bg-emerald-600 text-emerald-800
   
   C. TIPOGRAFÍA:
   - Fuente principal: font-sans (sistema)
   - Contraseña (monospace): font-mono text-xl md:text-2xl
   - Títulos: text-3xl font-bold
   - Subtítulos: text-xl font-semibold
   - Texto normal: text-base
   - Etiquetas: text-sm
   
   D. ESPACIADO:
   - Contenedor principal: max-w-2xl mx-auto p-6
   - Entre secciones: space-y-6
   - Entre elementos: space-y-4
   - Padding de cards: p-6
   - Padding de botones: px-6 py-3
   
   E. COMPONENTES VISUALES:
   
   BOTÓN PRINCIPAL (Generar):
   - Clases: "w-full bg-blue-600 hover:bg-blue-700 text-white 
     font-bold py-4 px-6 rounded-lg transition-all duration-200 
     shadow-lg hover:shadow-xl transform hover:scale-105"
   
   BOTÓN COPIAR:
   - Normal: "bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 
     rounded-md transition-colors"
   - Copiado: "bg-green-500 text-white px-4 py-2 rounded-md"
   
   DISPLAY DE CONTRASEÑA:
   - Container: "bg-gray-800 border-2 border-gray-700 rounded-lg p-4 
     flex items-center justify-between"
   - Texto: "font-mono text-2xl text-gray-100 break-all select-all"
   
   SLIDER (longitud):
   - Input: "w-full h-2 bg-gray-700 rounded-lg appearance-none 
     cursor-pointer accent-blue-600"
   
   CHECKBOX:
   - Input: "w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 
     rounded focus:ring-2 focus:ring-blue-500"
   - Label: "ml-3 text-gray-300"
   
   STRENGTH METER (barra de progreso):
   - Container: "w-full bg-gray-700 rounded-full h-4"
   - Barra: "h-4 rounded-full transition-all duration-300" 
     + color dinámico según fortaleza

5. INTERACCIONES Y MICROANIMACIONES:
   - Generar contraseña: fade-in + slide-up
   - Copiar: cambio de color del botón (300ms)
   - Cambiar configuración: regenerar automáticamente
   - Hover en botones: scale(1.05) + shadow
   - Strength meter: transición suave del ancho y color
   - Aparición del historial: fade-in staggered

6. DISEÑO RESPONSIVE (Tailwind breakpoints):
   
   MÓVIL (<640px):
   - Stack vertical completo
   - Botones full-width
   - Texto de contraseña más pequeño (text-lg)
   - Historial colapsado por defecto
   
   TABLET (640px - 1024px):
   - Mantener stack vertical
   - Botones con padding mayor
   - Contraseña text-xl
   
   DESKTOP (>1024px):
   - Contenedor max-w-2xl centrado
   - Dos columnas para opciones (grid-cols-2)
   - Contraseña text-2xl

7. ACCESIBILIDAD (a11y):
   - Labels descriptivos en checkboxes
   - aria-label en botones de iconos
   - Contraste WCAG AA (verificar con herramientas)
   - Focus visible con ring-2 ring-blue-500
   - Navegación completa por teclado
   - Anuncios con aria-live para cambios importantes
   - Tooltips explicativos en opciones complejas

8. ESTADOS DE UI:
   - Estado inicial (sin contraseña)
   - Estado con contraseña generada
   - Estado "copiando" (feedback temporal)
   - Estado "copiado exitosamente"
   - Estado de error (si el navegador no soporta clipboard)
   - Estado de advertencia (configuración inválida)

Por favor, proporciona un diseño completo y detallado listo para implementar.

## PROMPT 3: FASE DE DESARROLLO

Necesito desarrollar un generador de contraseñas seguras completamente funcional 
con React y Tailwind CSS.

ESPECIFICACIONES DEL PROYECTO:
- Nombre: Generador de Contraseñas Seguras
- Stack: React 18+ (Hooks) + Tailwind CSS
- Formato: Artifact de React listo para usar
- Sin backend ni APIs externas
- Todo el código debe ser funcional y producción-ready

FUNCIONALIDADES REQUERIDAS (Checklist):
✅ Generación aleatoria de contraseñas seguras
✅ Control de longitud (slider de 4 a 50 caracteres)
✅ Opciones configurables:
   - Incluir/excluir mayúsculas (A-Z)
   - Incluir/excluir minúsculas (a-z)
   - Incluir/excluir números (0-9)
   - Incluir/excluir símbolos (!@#$%^&*()_+-=[]{}|;:,.<>?)
   - Excluir caracteres ambiguos (0, O, l, 1, I)
✅ Indicador visual de fortaleza de contraseña
✅ Botón "Copiar al portapapeles" con feedback visual
✅ Botón "Generar nueva contraseña"
✅ Regeneración automática al cambiar configuración
✅ Historial de últimas 5 contraseñas generadas (con timestamps)
✅ Diseño responsive (móvil, tablet, desktop)
✅ Dark mode por defecto con toggle a light mode
✅ Animaciones suaves en transiciones

ESPECIFICACIONES TÉCNICAS OBLIGATORIAS:

1. ARQUITECTURA DE COMPONENTES:

Estructura sugerida:
App
├── ThemeToggle
├── Header
├── PasswordDisplay
│   ├── PasswordText
│   └── CopyButton
├── StrengthMeter
├── ConfigurationPanel
│   ├── LengthSlider
│   └── CharacterOptions
├── GenerateButton
└── PasswordHistory
   
Usa componentes funcionales con hooks.

2. LÓGICA DE GENERACIÓN DE CONTRASEÑAS:
   
   Implementa una función `generatePassword()` que:
   - Reciba la configuración como parámetro
   - Use `crypto.getRandomValues()` para seguridad (no Math.random())
   - Construya un conjunto de caracteres según opciones seleccionadas
   - Valide que al menos una opción esté activa
   - Genere la contraseña aleatoria
   - Retorne la contraseña
   
   Incluye estas constantes:
```javascript
   const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
   const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
   const NUMBERS = '0123456789'
   const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?'
   const AMBIGUOUS = '0O1lI'
```

3. CÁLCULO DE FORTALEZA:
   
   Implementa una función `calculateStrength(password, config)` que:
   - Analice longitud (peso: 40%)
   - Analice variedad de caracteres (peso: 40%)
   - Analice entropía (peso: 20%)
   - Retorne objeto: { score: 0-100, level: 'weak'|'medium'|'strong'|'very-strong' }
   
   Fórmula sugerida:
   - Longitud: (length / 50) * 40
   - Variedad: (tipos_usados / 4) * 40
   - Entropía: Math.log2(pool_size) * length / 10

4. GESTIÓN DE ESTADO:
```javascript
   // Estado principal
   const [config, setConfig] = useState({
     length: 16,
     includeUppercase: true,
     includeLowercase: true,
     includeNumbers: true,
     includeSymbols: true,
     excludeAmbiguous: false
   })
   
   const [password, setPassword] = useState('')
   const [strength, setStrength] = useState({ score: 0, level: 'weak' })
   const [copied, setCopied] = useState(false)
   const [history, setHistory] = useState([])
   const [darkMode, setDarkMode] = useState(true)
```

5. FUNCIONALIDAD DE COPIAR:
   
   Implementa con Clipboard API:
```javascript
   const handleCopy = async () => {
     try {
       await navigator.clipboard.writeText(password)
       setCopied(true)
       setTimeout(() => setCopied(false), 2000)
     } catch (err) {
       // Fallback o mensaje de error
     }
   }
```

6. HISTORIAL:
   
   - Guarda últimas 5 contraseñas con timestamp
   - Formato: { id, password, strength, timestamp }
   - Permite copiar desde el historial
   - Muestra tiempo relativo (hace X minutos)

7. VALIDACIONES:
   
   - Si el usuario desactiva todas las opciones: mostrar advertencia
   - Longitud mínima: 4 caracteres
   - Longitud máxima: 50 caracteres
   - Al menos una opción de caracteres debe estar activa

8. DISEÑO CON TAILWIND:
   
   - Dark mode: bg-gray-900, text-gray-100
   - Light mode: bg-white, text-gray-900
   - Usa `dark:` prefix para estilos de dark mode
   - Componentes con rounded-lg, shadow-lg
   - Animaciones con transition-all duration-300
   - Responsive con breakpoints: sm:, md:, lg:
   
   COLORES DE FORTALEZA:
   - Muy débil: bg-red-500
   - Débil: bg-orange-500
   - Media: bg-yellow-500
   - Fuerte: bg-green-500
   - Muy fuerte: bg-emerald-600

9. ANIMACIONES Y TRANSICIONES:
   
   - Fade-in al generar nueva contraseña
   - Cambio de color suave en strength meter
   - Escala en hover de botones (hover:scale-105)
   - Feedback visual al copiar (cambio de ícono/color)
   - Transiciones suaves con ease-in-out

10. ACCESIBILIDAD:
    
    - Usar <label> con htmlFor en checkboxes
    - aria-label en botones de iconos
    - Contraste WCAG AA
    - Focus visible con focus:ring-2
    - Navegación por teclado funcional
    - role y aria-live donde sea apropiado

11. COMPORTAMIENTO RESPONSIVE:
    
    MÓVIL (<640px):
    - Stack vertical
    - Texto contraseña: text-lg
    - Botones full-width (w-full)
    - Padding reducido: p-4
    
    TABLET (640px-1024px):
    - Mantener stack
    - Texto contraseña: text-xl
    - Checkboxes en grid-cols-2
    
    DESKTOP (>1024px):
    - Contenedor centrado: max-w-2xl
    - Texto contraseña: text-2xl
    - Checkboxes en grid-cols-2

12. MANEJO DE ERRORES:
    
    - Try-catch en clipboard API
    - Mensaje amigable si clipboard no está disponible
    - Validación de configuración antes de generar
    - Fallback si crypto.getRandomValues() no está disponible

DATOS DE EJEMPLO:
Incluye un array de 10 contraseñas pre-generadas como ejemplos iniciales.

CRITERIOS DE ÉXITO:
1. ✅ Genera contraseñas aleatorias verdaderamente seguras
2. ✅ Todas las opciones funcionan correctamente
3. ✅ Copiar al portapapeles funciona en todos los navegadores modernos
4. ✅ Indicador de fortaleza es preciso y útil
5. ✅ Diseño responsive funciona en 320px hasta 1920px
6. ✅ Dark/light mode funciona perfectamente
7. ✅ Sin errores en consola
8. ✅ Código limpio y bien comentado

Por favor, genera el código completo del componente React con Tailwind CSS,
listo para usar en un artifact. Incluye:
- Imports necesarios (React, useState, useEffect, etc.)
- Todos los componentes
- Toda la lógica funcional
- Estilos completos con Tailwind
- Comentarios en secciones clave

## PROMPT 4: FASE DE PRUEBAS (QA)

Necesito un plan de pruebas básico para un generador de contraseñas con React.

═══════════════════════════════════════════════════════════
📱 INFORMACIÓN DE LA APLICACIÓN
═══════════════════════════════════════════════════════════
- Generador de contraseñas en React + Tailwind CSS
- Opciones: longitud, mayúsculas, minúsculas, números, símbolos
- Indicador de fortaleza visual
- Función copiar al portapapeles
- Historial de últimas 5 contraseñas
- Dark/light mode

═══════════════════════════════════════════════════════════
📋 PARTE 1: PLAN DE PRUEBAS GENERAL
═══════════════════════════════════════════════════════════

Genera un plan que incluya:

1. TIPOS DE PRUEBAS:
   - Funcionales (generación, opciones, copiar)
   - UI/UX (diseño, responsividad, accesibilidad)
   - Seguridad (aleatoriedad, fortaleza)
   - Compatibilidad (navegadores, dispositivos)
   - Rendimiento (velocidad de generación)

2. QUÉ PROBAR EN CADA TIPO:
   Describe brevemente qué verificar en cada categoría

3. HERRAMIENTAS:
   - Playwright o Cypress para automatización
   - React Testing Library para componentes
   - Lighthouse para performance y a11y

═══════════════════════════════════════════════════════════
🧪 PARTE 2: CASOS DE PRUEBA - FUNCIONALIDAD PRINCIPAL
═══════════════════════════════════════════════════════════

Genera 5 CASOS DE PRUEBA detallados:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CASO #[número]: [Nombre descriptivo]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
QUÉ PROBAR: [Funcionalidad específica]

PASOS:
1. [Paso específico]
2. [Paso específico]
3. [Paso específico]

QUÉ DEBERÍA PASAR:
- [Resultado esperado detallado]

CÓMO SÉ QUE FUNCIONA:
✓ [Criterio verificable 1]
✓ [Criterio verificable 2]

CÓMO SÉ QUE FALLÓ:
✗ [Indicador de fallo]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LOS 5 CASOS DEBEN SER:

CASO 1: Generar contraseña con configuración por defecto
CASO 2: Cambiar longitud y verificar contraseña generada
CASO 3: Activar/desactivar opciones de caracteres
CASO 4: Copiar contraseña al portapapeles
CASO 5: Verificar cálculo correcto de fortaleza

═══════════════════════════════════════════════════════════
🔐 PARTE 3: CASOS DE SEGURIDAD
═══════════════════════════════════════════════════════════

Genera 2 CASOS DE PRUEBA para seguridad:

CASO 6: Verificar aleatoriedad (no genera contraseñas repetidas)
CASO 7: Validar que usa crypto API seguro (no Math.random)

═══════════════════════════════════════════════════════════
🤖 PARTE 4: AUTOMATIZACIÓN
═══════════════════════════════════════════════════════════

Proporciona:

1. CÓDIGO DE EJEMPLO PARA AUTOMATIZAR:
   - Script básico en Playwright para 2 casos de prueba
   - Ejemplo de test unitario con React Testing Library
   - Cómo ejecutar los tests

2. CÓMO IA PUEDE AYUDAR:
   - Generar más casos de prueba variados
   - Crear datos de prueba (contraseñas de ejemplo)
   - Analizar resultados de pruebas
   - Detectar patrones de fallos

3. PROMPTS ÚTILES:
   Dame 3 prompts que puedo usar para:
   - Generar casos de prueba adicionales
   - Crear scripts de automatización
   - Validar seguridad de contraseñas generadas

═══════════════════════════════════════════════════════════
📦 FORMATO DE ENTREGA
═══════════════════════════════════════════════════════════

Todo en formato:
- Simple y directo
- Con ejemplos de código
- Listo para ejecutar
- Sin complicaciones técnicas