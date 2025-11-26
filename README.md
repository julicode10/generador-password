# Generador de Contraseñas Seguras

Proyecto React + Tailwind CSS (Vite) — Generador de contraseñas seguras, listo para ejecutar localmente.

Requisitos: Node.js >= 16

Instalación y ejecución:

```bash
npm install
npm run dev
```

El proyecto usa TailwindCSS (dark mode por clase). Para cambiar tema se puede usar el toggle en la UI.

Notas:
- El generador usa `crypto.getRandomValues()` cuando está disponible.
- Historial guardado en `localStorage` (últimas 5 entradas).
