import { Column, Entity, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProductVariant } from "./ProductVariant";

@Entity({ name: 'product_variant_options' })
export class ProductVariantOption {
    @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
    id: number

    @Column({ type: 'text', nullable: false })
    name: string;

    @Column({ type: 'text', nullable: false })
    value: number;

    @ManyToOne(() => ProductVariant, (variant) => variant.options)
    variant: ProductVariant
}