# 🍽️ Restaurantes de Euskadi

![Angular](https://img.shields.io/badge/Angular-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![JSON Server](https://img.shields.io/badge/API-JSON%20Server-orange)

## 📖 Descripción

Restaurantes de Euskadi es una aplicación web desarrollada con Angular
que permite consultar, buscar y descubrir restaurantes, asadores,
sidrerías, bodegas y bares de pintxos del País Vasco.

La aplicación utiliza los datos abiertos de Open Data Euskadi,
con un catálogo de 711 establecimientos gastronómicos.

Este proyecto forma parte de un reto académico del módulo de
Desarrollo de Interfaces de 2.º DAM.

## 🎯 Objetivos

- Consumir una API REST mediante HttpClient.
- Gestionar datos mediante interfaces y servicios.
- Implementar búsquedas y filtros dinámicos.
- Utilizar Signals para gestionar el estado de la aplicación.
- Implementar navegación mediante Angular Router.
- Diseñar una interfaz intuitiva, moderna y adaptable.

## ✨ Funcionalidades previstas

### Página principal

- Listado de los 711 restaurantes.
- Contador dinámico de resultados.
- Búsqueda por municipio sin distinguir mayúsculas y minúsculas.
- Filtro por territorio:
  - Bizkaia.
  - Gipuzkoa.
  - Araba/Álava.
- Selects encadenados de territorio y municipio.
- Paginación de resultados.
- Selección de un restaurante al azar.
- Acceso a los detalles de cada restaurante.

### Página de detalle

- Nombre del establecimiento.
- Descripción.
- Municipio y territorio.
- Dirección.
- Teléfono de contacto.
- Acceso a la página web oficial.
- Ubicación en Google Maps.
- Gestión de datos no disponibles.
- Navegación a la página principal.

### Aportaciones personales propuestas

- Diseño responsive.
- Ordenación alfabética de restaurantes.
- Botón para limpiar los filtros.
- Conservación de filtros mediante localStorage.
- Filtro por tipo de establecimiento.

## 🛠️ Tecnologías utilizadas

| Tecnología | Utilización |
|------------|-------------|
| Angular | Framework frontend |
| TypeScript | Lógica de la aplicación |
| HTML5 | Estructura de las interfaces |
| CSS3 | Estilos personalizados |
| Bootstrap 5.3 | Diseño responsive |
| JSON Server | Simulación de una API REST |
| RxJS | Gestión de observables |
| Angular Signals | Gestión del estado |
| Angular Router | Navegación entre páginas |
| ngx-pagination | Paginación de resultados |
| Git y GitHub | Control de versiones |
| Quicktype | Generación del modelo de datos |

## 📂 Estructura del proyecto

```text
restaurantes01/
├── public/
│   └── restaurantes.json
├── src/
│   ├── app/
│   │   ├── restaurante-lista/
│   │   │   ├── restaurante-lista.ts
│   │   │   ├── restaurante-lista.html
│   │   │   └── restaurante-lista.css
│   │   ├── restaurante-detalle/
│   │   │   ├── restaurante-detalle.ts
│   │   │   ├── restaurante-detalle.html
│   │   │   └── restaurante-detalle.css
│   │   ├── restaurante.ts
│   │   ├── restaurantes.ts
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.css
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── index.html
│   └── styles.css
├── angular.json
├── package.json
├── .gitignore
└── README.md
```

## ⚙️ Instalación y ejecución

### 1. Requisitos previos

Tener instalados:

- Node.js.
- npm.
- Angular CLI.
- Git.

### 2. Instalar las dependencias

Desde la carpeta del proyecto:

```bash
npm install
```

### 3. Instalar JSON Server

```bash
npm install -g json-server
```

### 4. Iniciar el servidor de datos

Desde la carpeta principal del proyecto:

```bash
json-server public/restaurantes.json
```

La API estará disponible en:

```text
http://localhost:3000/locations
```

### 5. Iniciar Angular

Abrir otra terminal y ejecutar:

```bash
ng serve
```

Acceder a la aplicación desde:

```text
http://localhost:4200
```

Los dos servidores deben permanecer activos durante la ejecución.

## 🔌 API REST

La aplicación consume los datos mediante las siguientes peticiones:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /locations | Obtener todos los restaurantes |
| GET | /locations/:id | Obtener un restaurante concreto |

El servicio Restaurantes dispone de dos métodos principales:

- `todos()`: devuelve todos los restaurantes.
- `uno(id)`: devuelve un restaurante mediante su identificador.

Ambos métodos devuelven un Observable.

## 🧭 Rutas

| Ruta | Componente |
|------|------------|
| `/` | RestauranteLista |
| `/detalle/:id` | RestauranteDetalle |

## 📊 Fuente de datos

Los datos proceden del portal oficial de Open Data Euskadi.

[Restaurantes, asadores, sidrerías, bodegas y bares de pintxos de Euskadi](https://opendata.euskadi.eus/catalogo/-/restaurantes-asadores-sidrerias-bodegas-y-bares-de-pintxos-de-euskadi/)

Se utiliza el archivo JSON adaptado y proporcionado por el profesorado.

## 📋 Estado del proyecto

- [ ] Creación y configuración del proyecto.
- [ ] Configuración de JSON Server.
- [ ] Creación del modelo de datos.
- [ ] Implementación del servicio.
- [ ] Listado de restaurantes.
- [ ] Búsqueda por municipio.
- [ ] Contador de resultados.
- [ ] Página de detalle.
- [ ] Paginación.
- [ ] Selects encadenados.
- [ ] Normalización de territorios.
- [ ] Enlace a la página web.
- [ ] Integración con Google Maps.
- [ ] Restaurante aleatorio.
- [ ] Aportaciones personales.
- [ ] Pruebas y documentación final.

## ⚠️ Consideraciones técnicas

- Los identificadores generados por JSON Server pueden cambiar
  al reiniciar el servidor.
- No se almacenarán identificadores de restaurantes en localStorage.
- Los campos opcionales deberán gestionarse correctamente.
- Los nombres de los municipios y territorios deberán normalizarse
  para evitar duplicados.
- Al modificar un filtro, la paginación volverá a la primera página.

## 👥 Autores

- Hanae El Hasnaoui.
- Segundo integrante del equipo.

## 🎓 Información académica

- Centro: CIFP Elorrieta-Erreka Mari LHII.
- Ciclo: Desarrollo de Aplicaciones Multiplataforma.
- Curso: 2.º DAM.
- Módulo: Desarrollo de Interfaces.
- Curso académico: 2026/2027.
- Modalidad: Trabajo por parejas.
- Duración: 8 horas.

---

Proyecto desarrollado con fines educativos.
