# Alcoblock

Gestión de talento humano y seguridad vial

## 1. Clonar el repositorio

Abre una terminal en **Git Bash** y ejecuta:

```bash
git clone https://github.com/andresss-g-m/ALCOBLOCK.git
```

Abre la carpeta del proyecto con **Visual Studio Code** y asegúrate de estar en la raíz del repositorio:

```bash
ALCOBLOCK
```

## 2. Iniciar el backend simulado

Abre una terminal en Visual Studio Code y ejecuta:

```bash
cd alcoblock-api
```

Instala las dependencias:

```bash
npm install
```

Inicia el servidor:

```bash
node start
```

El backend estará disponible en:

```text
http://localhost:3001
```

## 3. Iniciar el frontend simulado

Abre una **segunda terminal** en Visual Studio Code.

Ingresa a la carpeta del frontend:

```bash
cd Alcoblock-React
```

Instala las dependencias:

```bash
npm install
```

Inicia el proyecto:

```bash
npm run dev
```

Abre en el navegador la dirección que aparece en la terminal. Por defecto:

```text
http://localhost:5173
```

## 4. Requisitos previos

- [Node.js](https://nodejs.org/) instalado.
- npm instalado.
- [Git](https://git-scm.com/) instalado.
- [Visual Studio Code](https://code.visualstudio.com/) recomendado.

---

**Importante:** Mantén abiertas las dos terminales mientras utilizas Alcoblock: una para el backend y otra para el frontend.