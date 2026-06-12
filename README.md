# API RESTful de Productos con Express.js

## ¿Qué hace esta API?

Esta API permite gestionar un catálogo de productos mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar). Está construida con Node.js y Express.js, y los datos se almacenan en memoria usando un array definido en el archivo `data.js`.

Los productos tienen los siguientes campos:
- `id`: identificador único (se asigna automáticamente)
- `nombre`: nombre del producto
- `precio`: precio del producto (número)
- `categoria`: categoría del producto

---

## Estructura del proyecto

```
api-productos/
├── index.js      → servidor principal (configura Express y el puerto)
├── routes.js     → definición de todas las rutas CRUD
├── data.js       → array con los datos de los productos
└── README.md     → documentación del proyecto
```

**Decisiones de diseño:**
- Se separaron las rutas en `routes.js` para mantener el código ordenado y fácil de leer.
- Los datos se guardan en un array en `data.js` sin necesidad de base de datos.
- El servidor escucha en el puerto `3001`.
- Las validaciones de entrada se manejan con `express-validator`.

---

## Instalación y ejecución

**Requisitos:** tener Node.js instalado.

1. Clonar o descargar el proyecto
2. Instalar dependencias:
```bash
npm install
```
3. Iniciar el servidor:
```bash
# producción
npm start

# desarrollo (reinicia automáticamente al guardar cambios)
npm run dev
```

El servidor estará disponible en: `http://localhost:3001`

---

## Endpoints disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/products` | Listar todos los productos |
| GET | `/products/:id` | Obtener un producto por ID |
| POST | `/products` | Crear un nuevo producto |
| PUT | `/products/:id` | Actualizar un producto existente |
| DELETE | `/products/:id` | Eliminar un producto |

---

## Ejemplos de pruebas

### 1. GET → Listar todos los productos

**Petición:**
```bash
curl -X GET http://localhost:3001/products
```

**Respuesta JSON (200 OK):**
```json
[
  { "id": 1, "nombre": "Notebook Lenovo IdeaPad", "precio": 599990, "categoria": "Tecnología" },
  { "id": 2, "nombre": "Mouse Inalámbrico Logitech", "precio": 15990, "categoria": "Tecnología" },
  { "id": 3, "nombre": "Escritorio de Madera", "precio": 89990, "categoria": "Muebles" }
]
```

![GET todos los productos](./screenshots/get-all.png)

---

### 2. POST → Crear un nuevo producto

**Petición:**
```bash
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Teclado Mecánico", "precio": 35990, "categoria": "Tecnología"}'
```

**Respuesta JSON (201 Created):**
```json
{
  "id": 6,
  "nombre": "Teclado Mecánico",
  "precio": 35990,
  "categoria": "Tecnología"
}
```

**Error si faltan campos (400 Bad Request):**
```json
{
  "errores": ["El precio es obligatorio", "La categoria es obligatoria"]
}
```

![POST crear producto](./screenshots/crear-producto.png)

---

### 3. PUT → Actualizar un producto existente

**Petición:**
```bash
curl -X PUT http://localhost:3001/products/1 \
  -H "Content-Type: application/json" \
  -d '{"precio": 549990}'
```

**Respuesta JSON (200 OK):**
```json
{
  "id": 1,
  "nombre": "Notebook Lenovo IdeaPad",
  "precio": 549990,
  "categoria": "Tecnología"
}
```

**Error si no existe (404 Not Found):**
```json
{
  "error": "Producto no encontrado"
}
```

![PUT actualizar producto](./screenshots/update.png)

---

### 4. DELETE → Eliminar un producto

**Petición:**
```bash
curl -X DELETE http://localhost:3001/products/3
```

**Respuesta JSON (200 OK):**
```json
{
  "mensaje": "Producto eliminado correctamente",
  "producto": {
    "id": 3,
    "nombre": "Escritorio de Madera",
    "precio": 89990,
    "categoria": "Muebles"
  }
}
```

**Error si no existe (404 Not Found):**
```json
{
  "error": "Producto no encontrado"
}
```

![DELETE eliminar producto](./screenshots/delete.png)
