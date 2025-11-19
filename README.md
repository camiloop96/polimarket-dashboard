# Polimarket Dashboard

Dashboard web para el sistema Polimarket construido con React, TypeScript, Vite y Tailwind CSS v4.

## 🚀 Tecnologías

- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server ultrarrápido
- **Tailwind CSS v4** - Framework de utilidades CSS
- **Redux Toolkit** - Gestión de estado global
- **Redux Saga** - Middleware para efectos secundarios
- **React Router v7** - Enrutamiento
- **Radix UI** - Componentes accesibles sin estilos
- **Lucide React** - Iconos
- **Axios** - Cliente HTTP
- **Formik** - Manejo de formularios

## 📋 Requisitos

- Node.js (v18 o superior)
- npm o yarn

## 🔧 Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno (si es necesario):**
```bash
cp .env.example .env
```

Edita el archivo `.env` con la URL de la API:

```env
VITE_API_URL=http://localhost:9006/api
```

3. **Iniciar el servidor de desarrollo:**
```bash
npm run dev
```

El servidor de desarrollo se iniciará en `http://localhost:5173`

## 📁 Estructura del Proyecto

```
polimarket-dashboard/
├── public/                  # Archivos estáticos
├── src/
│   ├── assets/             # Recursos (imágenes, etc.)
│   ├── components/          # Componentes reutilizables
│   │   ├── layout/         # Componentes de layout
│   │   └── ui/             # Componentes UI base (Radix UI)
│   ├── features/           # Módulos de funcionalidades
│   │   ├── security/       # Autenticación y login
│   │   ├── dashboard/      # Dashboard principal
│   │   ├── patients/       # Gestión de pacientes
│   │   ├── appointments/   # Gestión de citas
│   │   ├── clients/        # Gestión de clientes
│   │   ├── products/       # Gestión de productos
│   │   ├── sales/          # Gestión de ventas
│   │   ├── sellers/        # Gestión de vendedores
│   │   ├── suppliers/      # Gestión de proveedores
│   │   ├── deliveries/     # Gestión de entregas
│   │   ├── integrations/   # Integraciones
│   │   ├── chat-core/      # Sistema de chat
│   │   ├── reports/        # Reportes
│   │   ├── settings/       # Configuraciones
│   │   ├── profile/        # Perfil de usuario
│   │   └── inventory/      # Inventario
│   ├── lib/                # Utilidades y configuraciones
│   │   ├── api/            # Configuración de Axios
│   │   ├── store/          # Configuración de Redux
│   │   └── utils/          # Utilidades generales
│   ├── App.tsx             # Componente principal
│   ├── index.css           # Estilos globales (Tailwind)
│   └── main.tsx            # Punto de entrada
├── index.html
├── vite.config.ts          # Configuración de Vite
├── tailwind.config.ts      # Configuración de Tailwind
├── tsconfig.json           # Configuración de TypeScript
└── package.json
```

## 🛠️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Compila el proyecto para producción
- `npm run preview` - Previsualiza el build de producción
- `npm run lint` - Ejecuta el linter
- `npm run typecheck` - Verifica tipos TypeScript sin compilar
- `npm run typecheck:watch` - Verifica tipos en modo watch

## 🎨 Estilos

El proyecto utiliza **Tailwind CSS v4** con el plugin de Vite:

- Los estilos se importan directamente en `index.css` con `@import "tailwindcss"`
- No se requiere archivo de configuración `tailwind.config.js` en v4
- Se usa el plugin `@tailwindcss/vite` para integración con Vite

### Convenciones de Estilos

- **NUNCA usar** las clases `space-y-*` de Tailwind
- **SIEMPRE usar** `flex flex-col gap-*` en su lugar
- Ejemplo: en lugar de `space-y-4` usar `flex flex-col gap-4`

## 🔄 Gestión de Estado

El proyecto utiliza **Redux Toolkit** con **Redux Saga**:

- **Slices:** Definidos en `features/[feature]/redux/slices/`
- **Sagas:** Definidos en `features/[feature]/redux/sagas/`
- **Selectors:** Definidos en `features/[feature]/redux/selectors/`
- **API:** Funciones de API en `features/[feature]/api/[api].api.ts`

## 🧭 Enrutamiento

El enrutamiento se maneja con **React Router v7**:

- Rutas protegidas con el componente `ProtectedRoute`
- Rutas públicas para login y autenticación
- Subrutas manejadas directamente en las vistas (no en el sidebar)

## 📦 Componentes UI

Los componentes base utilizan **Radix UI** para accesibilidad:

- Componentes sin estilos predefinidos
- Estilos personalizados con Tailwind CSS
- Componentes disponibles en `src/components/ui/`

### Componentes Disponibles

- Avatar, Dialog, Dropdown Menu, Label, Select, Switch, Tabs, Tooltip

## 📝 Formularios

Los formularios utilizan **Formik** para manejo de estado:

- Los componentes select deben estar orientados a Formik
- No usar componentes HTML select nativos
- Validación integrada con Formik

## 🔐 Autenticación

- Autenticación basada en cookies HTTP-only
- Rutas protegidas con `ProtectedRoute`
- Redirección automática al login si no está autenticado
- Estado de autenticación gestionado en Redux

## 🌐 API

La comunicación con el backend se realiza mediante **Axios**:

- Configuración centralizada en `src/lib/api/`
- Interceptores para manejo de errores y autenticación
- Base URL configurable mediante variables de entorno

## 🏗️ Arquitectura

El proyecto sigue una arquitectura basada en features:

- **Features:** Cada funcionalidad está encapsulada en su propia carpeta
- **Componentes:** Componentes reutilizables en `components/`
- **Redux:** Estado global por feature
- **API:** Funciones de API separadas por feature

## 📱 Responsive Design

El dashboard está diseñado para ser responsive:

- Mobile-first approach
- Breakpoints de Tailwind CSS
- Layout adaptativo

## 🚀 Build y Despliegue

### Desarrollo

```bash
npm run dev
```

### Producción

1. **Compilar el proyecto:**
```bash
npm run build
```

2. **Previsualizar el build:**
```bash
npm run preview
```

El build se genera en la carpeta `dist/` y puede ser servido por cualquier servidor estático (Nginx, Apache, etc.)

## 🔍 TypeScript

El proyecto utiliza TypeScript estricto:

- Verificación de tipos en tiempo de compilación
- Path aliases configurados (`@/` apunta a `src/`)
- Tipos compartidos entre features cuando sea necesario

## 📸 Screenshots

A continuación se muestran capturas de pantalla de las diferentes secciones del dashboard:

### Dashboard Principal
![Dashboard](public/screenshots/01-dashboard.png)

### Gestión de Clientes
![Clientes](public/screenshots/02-clients.png)

### Catálogo de Productos
![Productos](public/screenshots/03-products.png)

### Control de Inventario
![Inventario](public/screenshots/04-inventory.png)

### Gestión de Ventas
![Ventas](public/screenshots/05-sales.png)

### Proveedores
![Proveedores](public/screenshots/06-suppliers.png)

### Entregas
![Entregas](public/screenshots/07-deliveries.png)

### Vendedores
![Vendedores](public/screenshots/08-sellers.png)

### Reportes
![Reportes](public/screenshots/09-reports.png)

### Configuración
![Configuración](public/screenshots/10-settings.png)

### Perfil de Usuario
![Perfil](public/screenshots/11-profile.png)

## 📚 Documentación

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Router Documentation](https://reactrouter.com/)
- [Radix UI Documentation](https://www.radix-ui.com/)

## 📄 Licencia

MIT
