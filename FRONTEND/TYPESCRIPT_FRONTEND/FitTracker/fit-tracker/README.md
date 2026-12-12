# FitTracker

Aplicación web desarrollada con React y TypeScript para registrar un perfil de usuario, ejercicios y rutinas de entrenamiento, además de calcular estadísticas de entrenamiento.

## Requisitos

- Node.js
- npm

## Instalación

Clona el repositorio y entra en la carpeta del proyecto:

```bash
cd FRONTEND/TYPESCRIPT_FRONTEND/FitTracker/fit-tracker
```

Instala las dependencias:

```bash
npm install
```

## Ejecutar el proyecto

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

Luego abre en el navegador la dirección que muestra Vite en la terminal.

## Compilar TypeScript

Para comprobar y compilar el código TypeScript utilizando `tsc`:

```bash
npx tsc --noEmit
```

Este comando permite verificar que el proyecto no tenga errores de TypeScript sin generar archivos JavaScript.

# Generar build de producción

npm run build

## Tecnologías

- React
- TypeScript
- Vite
- CSS
- ESLint

## Configuración de la API de ejercicios

FitTracker utiliza API Ninjas para buscar ejercicios externos
mediante grupos musculares y filtros de búsqueda.

### Configurar las variables de entorno

1. Crear una cuenta en [API Ninjas](https://api-ninjas.com/).
2. Obtener una clave de API desde la cuenta.
3. Crear un archivo `.env` en la raíz del proyecto,
   al mismo nivel de `package.json`.
4. Utilizar el archivo `.env.example` como referencia.
5. Agregar la siguiente variable:

```env
VITE_API_NINJAS_KEY=tu_clave_de_api
```

Reemplazar `tu_clave_de_api` por la clave obtenida en API Ninjas.

### Ejecutar el proyecto

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Si el servidor de desarrollo ya estaba ejecutándose cuando se
creó o modificó el archivo `.env`, detenerlo y ejecutar
nuevamente `npm run dev`.

Si la clave no está configurada o la API no está disponible,
FitTracker mostrará un mensaje de error y permitirá continuar
trabajando con el catálogo local de ejercicios.
