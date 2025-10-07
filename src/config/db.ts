import "reflect-metadata"
import { DataSource } from "typeorm"
import { Product } from "../entities/Product"
import { ProductVariant } from "../entities/ProductVariant"
import { ProductVariantOption } from "../entities/ProductVariantOption"
import { Category } from "../entities/Category"
import { Brand } from "../entities/Brand"
import { Review } from "../entities/Review"

export const datasource = new DataSource({
    type: 'postgres',
    url: process.env.DATABASE_URL,
    entities: [Product, ProductVariant, ProductVariantOption, Category, Brand, Review],
    synchronize: true,
    ssl: false
});

