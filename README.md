# 🐰 Juego de Conejos (y Pandas 🐼)

Un emocionante juego multijugador de **Piedra, Papel o Tijeras** con temas personalizados, soporte online vía WebSockets y un sistema de autenticación seguro.

## ✨ Características

- **Duelos en Tiempo Real**: Juega contra otros usuarios a través de WiFi mediante Socket.io.
- **Modo Local**: Enfrentamiento clásico en un mismo dispositivo.
- **Temáticas Únicas**: Elige entre el escenario de "Conejos" 🐰 o el legendario "Duelo Panda" 🐼.
- **Autenticación Segura**: Sistema de login y registro usando JWT y Bcrypt.
- **Diseño Premium**: Interfaz moderna construida con Shadcn/ui, Tailwind CSS y animaciones fluidas.

## 🚀 Tecnologías

### Frontend
- **React 18** + **Vite**
- **TypeScript**
- **Tailwind CSS** + **Lucide Icons**
- **Shadcn/ui** (Radix UI)
- **Socket.io-client**
- **TanStack Query** (React Query)

### Backend
- **Node.js** + **Express**
- **Socket.io** para comunicación en tiempo real.
- **SQLite3** como motor de base de datos.
- **JWT** para manejo de sesiones.
- **BcryptJS** para encriptación de contraseñas.

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js (v18 o superior)
- npm o bun

### 1. Clonar el repositorio
```bash
git clone https://github.com/pruizru15-byte/juego-conejos.git
cd juego-conejos
```

### 2. Configuración del Backend
```bash
cd backend
npm install
```
Crea un archivo `.env` en la carpeta `backend` con lo siguiente:
```env
PORT=3000
JWT_SECRET=tu_secreto_super_seguro
```
Inicia el servidor:
```bash
npm start
# O para desarrollo
npm run dev
```

### 3. Configuración del Frontend
```bash
cd ../frontend
npm install
```
Inicia la aplicación:
```bash
npm run dev
```

## 📁 Estructura del Proyecto

```text
juego-conejos/
├── backend/            # Servidor Express, API y WebSockets
│   ├── controllers/    # Lógica de autenticación y usuarios
│   ├── routes/         # Definición de endpoints API
│   ├── index.js        # Punto de entrada y lógica de Socket.io
│   └── database.sqlite # Base de datos local
├── frontend/           # Aplicación React (Vite)
│   ├── src/
│   │   ├── components/ # Componentes del juego y UI
│   │   ├── lib/        # Configuración de Socket y utilidades
│   │   └── App.tsx     # Rutas y lógica principal
│   └── tailwind.config.ts
└── .gitignore          # Configuración de archivos ignorados por Git
```

## 🎨 Contribuir
Si eres un panda (o conejo) con ganas de mejorar este proyecto, ¡siéntete libre de hacer un fork y enviar un PR!

---
Hecho con 💜 por [pruizru15-byte](https://github.com/pruizru15-byte)
