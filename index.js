import express from 'express';
import productosRouter from './routes.js';

const app = express();
const PORT = 3001;

app.use(express.json());
app.use('/products', productosRouter);

const server = app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});