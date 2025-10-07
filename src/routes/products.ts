import express from 'express'
import { searchProducts } from '../controllers/product.controller'

const productRouter = express.Router()


productRouter.get('/search', searchProducts)


export default productRouter;