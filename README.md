# Proyecto de Pruebas Unitarias con Jest

Este proyecto contiene componentes React con sus respectivas pruebas unitarias utilizando Jest y React Testing Library.

## Componentes Implementados

### 1. Reloj Digital (DigitalClock)
- Muestra la hora actual en formato HH:MM:SS
- Se actualiza cada segundo
- Ubicación: `src/components/DigitalClock.tsx`
- Vista: `src/views/DigitalClockView.tsx`
- Ruta: `/digitalclock`

### 2. Contador Regresivo (CountdownTimer)
- Input para ingresar segundos y botón "Iniciar"
- Decrementa en 1 cada segundo hasta llegar a 0
- Muestra mensaje cuando termina
- Ubicación: `src/components/CountdownTimer.tsx`
- Vista: `src/views/CountdownTimerView.tsx`
- Ruta: `/countdowntimer`

### 3. Selector de Colores (ColorPicker)
- Input tipo color que cambia el fondo de un div
- Color inicial blanco (#ffffff)
- Persistencia en localStorage
- Ubicación: `src/components/ColorPicker.tsx`
- Vista: `src/views/ColorPickerView.tsx`
- Ruta: `/colorpicker`

### 4. Buscador en Lista (SearchList)
- Input de texto para filtrar una lista de nombres
- Filtrado en tiempo real
- Mensaje "No encontrado" cuando no hay coincidencias
- Ubicación: `src/components/SearchList.tsx`
- Vista: `src/views/SearchListView.tsx`
- Ruta: `/searchlist`

## Tecnologías Utilizadas

- React 19.1.1
- TypeScript
- Jest 30.1.2
- React Testing Library
- Tailwind CSS
- Vite

## Scripts Disponibles

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar pruebas
npm test

# Construir para producción
npm run build

# Verificar tipos TypeScript
npm run type-check

# Linting
npm run lint

# Formatear código
npm run format
```

## Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── DigitalClock.tsx
│   ├── DigitalClock.test.tsx
│   ├── CountdownTimer.tsx
│   ├── CountdownTimer.test.tsx
│   ├── ColorPicker.tsx
│   ├── ColorPicker.test.tsx
│   ├── SearchList.tsx
│   └── SearchList.test.tsx
├── views/              # Vistas de los componentes
│   ├── DigitalClockView.tsx
│   ├── CountdownTimerView.tsx
│   ├── ColorPickerView.tsx
│   └── SearchListView.tsx
└── routes/             # Configuración de rutas
    └── AppRoutes.tsx
```

## Pruebas Unitarias

Cada componente incluye pruebas unitarias completas que verifican:

- **DigitalClock**: Formato de hora, actualización cada segundo
- **CountdownTimer**: Funcionalidad de cuenta regresiva, validaciones
- **ColorPicker**: Cambio de colores, persistencia en localStorage
- **SearchList**: Filtrado de lista, mensajes de estado

## Instalación y Uso

1. Clonar el repositorio
2. Ejecutar `npm install`
3. Ejecutar `npm run dev` para desarrollo
4. Ejecutar `npm test` para las pruebas

## Autor

Proyecto desarrollado para pruebas unitarias con Jest en React.