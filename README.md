
# Autoras
-Hanae El Hasnaoui

-Hajar Nassit

# Mesa Euskadi - restaurantes01

Proyecto de Desarrollo de Interfaces de 2 DAM.

La aplicacion permite buscar y consultar restaurantes de Euskadi.

## 1. Iniciar el proyecto

Abrir la carpeta `restaurantes01` con Visual Studio Code.

Instalar las dependencias:

```bash
npm ci
```

Iniciar la API:

```bash
npm run api
```

Abrir otra terminal e iniciar Angular:

```bash
npm start
```

Tambien podemos iniciar los dos servidores juntos:

```bash
npm run dev
```

- Aplicacion: http://localhost:4200
- API: http://localhost:3000/locations

Para parar los servidores pulsamos Ctrl+C.

## 2. Tecnologias utilizadas

- Angular
- TypeScript
- HTML y CSS
- Bootstrap
- JSON Server
- HttpClient
- Signals
- Routing
- ngx-pagination

## 3. Funcionalidades

- Mostrar la lista de restaurantes.
- Buscar restaurantes por municipio.
- Filtrar por territorio, municipio y tipo.
- Ordenar los restaurantes por nombre.
- Seleccionar un restaurante al azar.
- Mostrar los resultados con paginacion.
- Consultar los detalles de un restaurante.
- Consultar los datos de contacto.
- Abrir la pagina web del restaurante.
- Ver la ubicacion en Google Maps.
- Recuperar los filtros seleccionados.

## 4. Estructura del proyecto

```text
restaurantes01/
├── public/
│   ├── restaurantes.json
│   └── images/
├── src/app/
│   ├── restaurante.ts
│   ├── restaurantes.ts
│   ├── datos.ts
│   ├── restaurante-lista/
│   ├── restaurante-detalle/
│   ├── app.ts
│   ├── app.html
│   ├── app.config.ts
│   └── app.routes.ts
├── documentacion/
└── package.json
```

## 5. Archivos principales

- `restaurante.ts`: interfaz con los datos del restaurante.
- `restaurantes.ts`: servicio para consultar la API.
- `datos.ts`: funciones para preparar los datos.
- `restaurante-lista`: lista, filtros y paginacion.
- `restaurante-detalle`: informacion de un restaurante.
- `app.routes.ts`: rutas de la aplicacion.
- `restaurantes.json`: datos de los 712 restaurantes.

## 6. Compilar el proyecto

```bash
npm run build
```

## 7. Documentacion

En la carpeta `documentacion` se encuentra la memoria, las pruebas, el resumen del examen y las capturas del proyecto.

## 8. Origen de los datos

Los datos pertenecen a Open Data Euskadi y fueron proporcionados por el profesor.

La imagen de los pintxos fue generada con inteligencia artificial y no pertenece a ningun restaurante concreto.

## 9. Importante

Se necesita Node.js 22.12 o superior dentro de la rama 22, o una version compatible con Angular 20.

La aplicacion utiliza la API del puerto 3000.

Los identificadores de los restaurantes pueden cambiar al reiniciar JSON Server.
