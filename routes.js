import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import productos from './data.js';

const router = Router();

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errores: errors.array().map(e => e.msg) });
    }
    next();
};

const createValidations = [
    body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio'),
    body('precio')
        .exists({ values: 'undefined' }).withMessage('El precio es obligatorio')
        .custom(v => typeof v === 'number').withMessage('El precio debe ser un número'),
    body('categoria').trim().notEmpty().withMessage('La categoria es obligatoria')
];

const updateValidations = [
    body().custom((_, { req }) => {
        const { nombre, precio, categoria } = req.body;
        if (!nombre && precio === undefined && !categoria) {
            throw new Error('Debes enviar al menos un campo para actualizar');
        }
        return true;
    }),
    body('nombre').optional().trim().notEmpty().withMessage('El nombre no puede estar vacío'),
    body('precio').optional()
        .custom(v => typeof v === 'number').withMessage('El precio debe ser un número'),
    body('categoria').optional().trim().notEmpty().withMessage('La categoria no puede estar vacía')
];

router.get('/', (req, res) => {
    res.json(productos);
});

router.get('/:id', (req, res) => {
    const producto = productos.find(p => p.id === parseInt(req.params.id));
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(producto);
});

router.post('/', createValidations, validate, (req, res) => {
    const { nombre, precio, categoria } = req.body;
    const nuevoProducto = { id: productos.length + 1, nombre, precio, categoria };
    productos.push(nuevoProducto);
    res.status(201).json(nuevoProducto);
});

router.put('/:id', updateValidations, validate, (req, res) => {
    const index = productos.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Producto no encontrado' });

    const { nombre, precio, categoria } = req.body;
    if (nombre) productos[index].nombre = nombre;
    if (precio !== undefined) productos[index].precio = precio;
    if (categoria) productos[index].categoria = categoria;

    res.json(productos[index]);
});

router.delete('/:id', (req, res) => {
    const index = productos.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Producto no encontrado' });

    const [eliminado] = productos.splice(index, 1);
    res.json({ mensaje: 'Producto eliminado correctamente', producto: eliminado });
});

export default router;
