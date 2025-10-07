import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Product } from './Product';


@Entity({ name: 'categories' })
export class Category {
    @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
    id: number

    @Column({ type: 'text', nullable: false })
    name: string;

    @OneToOne(() => Product, pdt => pdt.category)
    product: Product
}