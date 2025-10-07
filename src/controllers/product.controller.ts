import { Request, Response } from "express";
import { datasource } from "../config/db";
import { Product } from "../entities/Product";


export const searchProducts = async (req: Request, res: Response) => {
    const { handle, category, brand, minRating, maxRating, variantOption, minPrice, maxPrice } = req.query;
    
    const productRepo = datasource.getRepository(Product)

    let queryBuilder = productRepo.createQueryBuilder('products')

    queryBuilder = queryBuilder.where('products.handle = :handle', { handle })
        .leftJoinAndSelect('products.category', 'category')
        .leftJoinAndSelect('products.brand', 'brand')
        .leftJoinAndSelect('products.product_variants', 'variant')
        .leftJoinAndSelect('variant.product_variant_options', 'options')
        .orWhere('category.name = :category', {category})
        .orWhere('brand.name = :brand', {brand})
    
    
    if (minRating) {
        queryBuilder
        .leftJoinAndSelect('product.review', 'review')
        .andWhere('review.rating >= :rating', { rating: minRating })
    }

    if (maxRating) {
        queryBuilder
        .leftJoinAndSelect('product.review', 'review')
        .andWhere('review.rating <= :rating', { rating: maxRating })
    }

    if (minPrice) {
        queryBuilder
        .andWhere('variant.price <= :price', { price: minPrice })
    }

    if (maxPrice) {
        queryBuilder
        .andWhere('variant.price >= :price', { price: maxPrice })
    }

    if (variantOption) {
        queryBuilder.andWhere('options.name = :optionName', { optionName : variantOption })
    }

    const productCount = queryBuilder.getCount()
    const products = queryBuilder.getMany()

    return res.status(200).json({
        message: 'Products retrieved successfully',
        data: {
            products,
            totalCount: productCount
        }
    })

}