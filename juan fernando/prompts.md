# Ejercicio número 2 de IA for devs

## Herramientas usadas:
- [Chat bot de microsoft (GPT-5)](https://copilot.microsoft.com/).
- [Primer chat generado (Planeación)](https://copilot.microsoft.com/shares/kRC8t2dymxc4Pyee3rJGw).
- [Segundo chat generado (Ejecución)](https://copilot.microsoft.com/shares/j8di5T6y4n5QXYyHLXdfe).
- Los 4 pilares.
- Zero shot prompting.
- Formato Markdown.
- Template.
- Tree of thoughts.
- Modo consultor.
- Context engineering.


# Primera fase: planeación

[Chat bot - MS Copilot - (GPT-5)](https://copilot.microsoft.com/shares/kRC8t2dymxc4Pyee3rJGw).


# Primer prompt de planeación

---

# Prompt Pomodoro Timer

Eres un experto en prompts de aplicaciones **WEB SPA** con **html**, **css** y **javascript vanilla**.

Es necesario crear un **clon** de la aplicación **Pomodoro Timer** que se encuentra en la **URL https://pomofocus.io/**.

Genera un prompt con el mayor detalle posible, teniendo encuenta estilos y funcionalidad.
La aplicación generada con el prompt debe cumplir los siguientes requisitos:
- Temporizador Principal: Debe mostrar los minutos y segundos (ej: 25:00).
  - Modos de Tiempo:
    - Pomodoro: 25 minutos.
    - Short Break: 5 minutos.
    - Long Break: 15 minutos.
- Controles: Botón de Start, Pause y Skip current timer.
- Feedback Visual: El diseño debe ser limpio (basado en la **URL https://pomofocus.io/**). El color de fondo debe cambiar según el modo:
  - pomodoro (#ba4949)
  - short break (#38858a)
  - long break (#397097)
- Audio: La aplicación debe generar sonido (sonido de campana) al finalizar el tiempo.

La implementación de la aplicación debe realizarce en los siguientes archivos:

index.html: Estructura html de la aplicación.
```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Pomodoro Timer</title>
    
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🍅</text></svg>">

    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>

    <div id="app">
       <h1>AI Pomodoro Timer</h1>
    </div>

    <script src="script.js"></script>
</body>
</html>
```
style.css: Estilos de la aplicación.
```css
/* Seed CSS
    Utiliza la IA para generar los estilos completos.
    Puedes pedirle que se parezca a pomofocus.io
*/

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background-color: #f0f0f0; /* Color base, cámbialo con la IA */
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

/* Espacio para tus estilos generados...
*/
```
script.js: Archivo para la lógica de la aplicación.
```javascript
/**
 * AI Pomodoro Timer
 * * INSTRUCCIONES:
 * No escribas código aquí manualmente.
 * Pide a tu IA (ChatGPT/Claude/Gemini) que genere la lógica para:
 * 1. Manejar el temporizador (setInterval).
 * 2. Cambiar entre modos (25min / 5min).
 * 3. Actualizar el DOM.
 */

console.log("App iniciada. Esperando lógica generada por IA...");

// Pega aquí el código generado por la IA
```

El prompt debe estar en formtato marckdown.
El prompt debe ser entendible para un chat de inteligiencia artificial.
Si requieres mayor información, realiza las preguntas antes de generar el prompt.
Explora 3 posibilidades, evalua los resultados y genera una respuesta final.

---

# Segundo prompt de planeación

---

- Necesito que el temporizador quede listo para reiniciar manualmente.
- Quiero incluir contadores de ciclos (ej. #1, #2) como en el sitio de referencia.

---

# Segunda fase: ejecución

[Chat bot - MS Copilot - (GPT-5)](https://copilot.microsoft.com/shares/j8di5T6y4n5QXYyHLXdfe).

---

# Primer prompt de ejecución

---

# Prompt Final: Clon de Pomodoro Timer (SPA en HTML/CSS/JS Vanilla)

## Objetivo
Generar una aplicación web tipo SPA que replique la funcionalidad y estilo de **Pomofocus.io**, con temporizador manual y contador de ciclos. La implementación debe realizarse en los archivos `index.html`, `style.css` y `script.js` provistos.

---

## Requisitos funcionales

- **Modos de tiempo:**
  - Pomodoro: 25 minutos.
  - Short Break: 5 minutos.
  - Long Break: 15 minutos.
- **Temporizador principal:**
  - Mostrar minutos y segundos en formato `mm:ss` (ejemplo: 25:00).
  - Al finalizar, reproducir sonido de campana.
  - **No encadenar automáticamente** al siguiente modo: queda listo para reiniciar manualmente.
- **Controles:**
  - Botón **Start**: inicia el temporizador.
  - Botón **Pause**: pausa el temporizador.
  - Botón **Skip**: reinicia el temporizador del modo actual.
- **Contador de ciclos:**
  - Mostrar número de ciclo completado (ejemplo: `#1`, `#2`).
  - Incrementar al finalizar un Pomodoro.
  - Resetear manualmente si el usuario lo desea.
- **Feedback visual:**
  - Fondo cambia según el modo:
    - Pomodoro → `#ba4949`
    - Short Break → `#38858a`
    - Long Break → `#397097`

---

## Requisitos visuales

- **Diseño limpio y centrado**, inspirado en Pomofocus.io.
- **Tabs de modo**: Pomodoro, Short Break, Long Break.
- **Temporizador grande**: tipografía clara, tamaño destacado.
- **Botones prominentes**: Start/Pause principal, Skip secundario.
- **Transiciones suaves**: cambio de color de fondo con `transition`.
- **Responsive**: ajusta tamaños en móvil.
- **Tipografía:** `Inter`, sans-serif.

---

## Accesibilidad

- Roles y atributos ARIA en tabs y botones.
- Foco visible en todos los controles.
- Contraste adecuado en cada modo.
- `aria-live="polite"` para el temporizador.

---

## Lógica de estado (script.js)

- **Estado global:**
  ```js
  {
    mode: 'pomodoro' | 'short' | 'long',
    durations: { pomodoro: 1500, short: 300, long: 900 },
    remainingSeconds: number,
    isRunning: boolean,
    intervalId: null | number,
    cycleCount: number
  }
  ```
- **Funciones:**
  - `init()`: inicializa eventos y render.
  - `setMode(mode)`: cambia modo y reinicia temporizador.
  - `startTimer()`: inicia cuenta regresiva.
  - `pauseTimer()`: pausa temporizador.
  - `skipTimer()`: reinicia temporizador del modo actual.
  - `formatTime(seconds)`: retorna `mm:ss`.
  - `render()`: actualiza DOM (contador, botones, fondo, ciclo).
  - `playBell()`: reproduce sonido de campana.
  - `incrementCycle()`: suma +1 al contador al terminar un Pomodoro.

---

## Estilos (style.css)

- **Body centrado** con flexbox.
- **Contenedor principal** con ancho máximo ~480px.
- **Tabs** con estado activo destacado.
- **Temporizador** con font-size grande (120–160px).
- **Botones** con estilos primario/secundario.
- **Colores por modo** aplicados al body o wrapper.
- **Transiciones** en `background-color`.

---

## Audio

- Sonido de campana breve al finalizar el temporizador.
- Implementar con `<audio>` embebido o Web Audio API.

---

## Criterios de aceptación

- Temporizador inicia, pausa y reinicia correctamente.
- Al llegar a 0:00 suena la campana y el temporizador se detiene.
- El contador de ciclos incrementa al finalizar un Pomodoro.
- Cambio de modo aplica duración y color correctos.
- UI accesible y responsive.

---

## Archivos base

archivo `index.html`:
```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Pomodoro Timer</title>
    
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🍅</text></svg>">

    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>

    <div id="app">
       <h1>AI Pomodoro Timer</h1>
    </div>

    <script src="script.js"></script>
</body>
</html>
```

archivo `style.css`:
```css
/* Seed CSS
    Utiliza la IA para generar los estilos completos.
    Puedes pedirle que se parezca a pomofocus.io
*/

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background-color: #f0f0f0; /* Color base, cámbialo con la IA */
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

/* Espacio para tus estilos generados...
*/
```

archivo `script.js`:
```javascript
/**
 * AI Pomodoro Timer
 * * INSTRUCCIONES:
 * No escribas código aquí manualmente.
 * Pide a tu IA (ChatGPT/Claude/Gemini) que genere la lógica para:
 * 1. Manejar el temporizador (setInterval).
 * 2. Cambiar entre modos (25min / 5min).
 * 3. Actualizar el DOM.
 */

console.log("App iniciada. Esperando lógica generada por IA...");

// Pega aquí el código generado por la IA
```

