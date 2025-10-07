import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm'
import { ProductVariant } from './ProductVariant';
import { Category } from './Category';
import { Review } from './Review';
import { Brand } from './Brand';


// Product
// - id
// - name
// - handle
// - categoryId → Category
// - brandId → Brand
// - reviewID → Review
// - variants: [ProductVariant]


@Entity({ name: 'products' })
export class Product {
    @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
    id: number

    @Column({ type: 'text', nullable: false })
    name: string;

    @Column({ type: 'text', nullable: false })
    handle: string;

    @Column({ type: 'bigint', nullable: false })
    categoryId: number;

    @Column({ type: 'bigint', nullable: false })
    brandId: number;

    @Column({ type: 'bigint', nullable: false })
    reviewId: number;

    @OneToOne(() => Category, (category) => category.products)
    @JoinColumn({ name: 'categoryId' })
    category: Category

    @OneToOne(() => Brand,  (brand) => brand.products)
    @JoinColumn({ name: 'brandId' })
    brand: Brand

    @OneToOne(() => Review,  (review) => review.products)
    @JoinColumn({ name: 'reviewId' })
    review: Review 

    @OneToMany(() => ProductVariant, (variant) => variant.product)
    variants: ProductVariant[];
}