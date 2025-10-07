import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Product } from './Product';


@Entity({ name: 'brands' })
export class Brand {
    @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
    id: number

    @Column({ type: 'text', nullable: false })
    name: string;

    @OneToOne(() => Product, pdt => pdt.brand)
    product: Product
}