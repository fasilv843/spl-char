import { Column, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { ProductVariantOption } from './ProductVariantOption';
import { Product } from './Product';


// ProductVariant
// - id
// - name
// - price
// - options: [ProductVariantOption]

// ProductVariantOption
// - id
// - name
// - value

@Entity({ name: 'product_variants' })
export class ProductVariant {
    @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
    id: number

    @Column({ type: 'text', nullable: false })
    name: string;

    @Column({ type: 'int', nullable: false })
    price: number;

    @OneToMany(() => ProductVariantOption, (option) => option.variant)
    options: ProductVariantOption[]

    @ManyToOne(() => Product, (pdt) => pdt.variants)
    product: Product
}