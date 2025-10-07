import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Product } from './Product';

@Entity({ name: 'reviews' })
export class Review {
    @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
    id: number;

    @Column({ type: 'smallint', unsigned: true, nullable: false })
    rating: number;

    @Column({ type: 'text', nullable: false })
    comment: string;

    @OneToOne(() => Product, pdt => pdt.review)
    products: Produc
}