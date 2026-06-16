# Renta de Camionetas Vallarta

Una aplicación web para renta de camionetas SUV premium en Puerto Vallarta.

## Características

- **Vehículos Premium**: Suburban, Yukon y Escalade
- **Servicios Flexibles**: Renta por día, por hora, fragmentos o traslados
- **Con o sin chofer**: Opciones para diferentes necesidades
- **Interfaz moderna**: Construida con React y Tailwind CSS
- **Totalmente responsive**: Optimizada para móviles y escritorio

## Tecnologías

- React 18 con TypeScript
- Vite para desarrollo y build
- Tailwind CSS para estilos
- React Router para navegación SPA
- Radix UI para componentes
- Lucide React para iconos

## Desarrollo Local

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Verificar tipos de TypeScript
pnpm typecheck

# Ejecutar tests
pnpm test
```

## Build para Producción

```bash
# Generar build estático
pnpm build
```

Esto generará los archivos estáticos en la carpeta `dist/`.

## Despliegue en Hostgator

1. **Construir el proyecto:**

   ```bash
   pnpm build
   ```

2. **Subir archivos:**
   - Subir todo el contenido de la carpeta `dist/` al directorio público de tu hosting (normalmente `public_html/`)
   - Asegúrate de que el archivo `.htaccess` también se suba para el correcto funcionamiento del SPA routing

3. **Configuración del servidor:**
   - Hostgator soporta archivos `.htaccess` automáticamente
   - No se requiere configuración adicional del servidor
   - La aplicación funcionará como un sitio estático con routing del lado cliente

## Estructura del Proyecto

```
client/                 # Código fuente de React
├── components/         # Componentes reutilizables
├── pages/             # Páginas de la aplicación
├── data/              # Datos estáticos (servicios, vehículos)
├── lib/               # Utilidades
└── hooks/             # Hooks personalizados

public/                # Archivos estáticos
├── .htaccess          # Configuración para SPA en Apache
├── favicon.ico        # Favicon
└── robots.txt         # SEO

dist/                  # Build de producción (generado)
```

## Funcionalidades

### Servicios Disponibles

- **Por día**: Renta completa por 24 horas
- **Por fragmento**: Renta de 12 horas
- **Por hora**: Renta mínima de 4 horas
- **Traslados**: Servicios punto a punto

### Vehículos

- **Chevrolet Suburban**: Para grupos grandes
- **GMC Yukon**: Comodidad y espacio
- **Cadillac Escalade**: Lujo y elegancia

### Características de la App

- Wizard de reservación paso a paso
- Calculadora automática de precios
- Validación de formularios
- Almacenamiento local de reservas
- Diseño responsive
- Interfaz intuitiva en español

## Personalización

### Modificar Precios

Los precios se configuran en `client/data/services.ts`

### Agregar Vehículos

Los vehículos se definen en `client/data/services.ts`

### Cambiar Colores

Los colores del tema se configuran en `client/global.css`

## Soporte

Para soporte técnico, contactar al desarrollador del proyecto.
