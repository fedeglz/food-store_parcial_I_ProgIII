# Food Store - Parcial Programación III

## Nombre y Apellido

* Nombre: Federico González
* Carrera: Tecnicatura Universitaria en Programación a Distancia

---

## Descripción

Este proyecto consiste en una aplicación web tipo tienda desarrollada como parte del primer parcial de la materia **Programación III**.

La aplicación permite:

* Visualizar un catálogo de productos
* Filtrar productos por categoría
* Buscar productos por nombre
* Agregar productos a un carrito
* Gestionar el carrito (eliminar productos, vaciarlo)
* Persistir datos utilizando **localStorage**

---

## Tecnologías utilizadas

* HTML5
* CSS
* TypeScript
* Vite (entorno de desarrollo)

---

## Estructura del proyecto

```
src/
│
├── data/
│   └── data.ts
│
├── pages/
│   └── store/
│       ├── home/
│       │   ├── home.html
│       │   └── home.ts
│       │
│       └── cart/
│           ├── cart.html
│           └── cart.ts
│
├── types/
│   ├── product.ts
│   └── categoria.ts
│
├── utils/
│
├── main.ts
└── style.css
```

---

## Instalación y ejecución

### 1 - Clonar el repositorio

```bash
git clone https://github.com/fedeglz/food-store_parcial_I_ProgIII.git
```

### 2 - Instalar dependencias

```bash
pnpm install
```

---

### 3 - Ejecutar el proyecto

```bash
pnpm dev
```

---

### 4 - Abrir en el navegador

El proyecto se ejecutará en:

```
http://localhost:5173
```

---

## Funcionalidades principales

### Catálogo de productos

Los productos se renderizan dinámicamente a partir de un archivo de datos (`data.ts`).

---

### Búsqueda

Permite filtrar productos en tiempo real según el texto ingresado.

---

### Filtros por categoría

Se pueden visualizar productos según su categoría utilizando filtros dinámicos.

---

### Carrito de compras

* Agregar productos
* Incrementar cantidad
* Eliminar productos
* Vaciar carrito
* Calcular total

---

### Persistencia de datos

El carrito se guarda en **localStorage**, permitiendo mantener los datos al recargar la página.

---

## Conceptos aplicados

* Manipulación del DOM
* Programación con TypeScript
* Uso de métodos de arrays:

  * `map`
  * `filter`
  * `some`
  * `reduce`
* Manejo de eventos
* Persistencia en navegador

---

## Video de presentación

En el video se muestra:

* Funcionamiento de la aplicación
* Explicación del código
* Decisiones de implementación
* Dificultades encontradas

---