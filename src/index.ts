import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import { datasource } from './config/db';
import productRouter from './routes/products';

const app = express()

const PORT = process.env.PORT || 3000;

(async function() {
    await datasource.initialize()

    app.use(express.json());

    app.use('/api/products', productRouter)
    app.listen(PORT, () => console.log(`Server is listening on http://localhost:${PORT}`));
})()

