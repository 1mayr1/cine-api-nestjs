import { Column, Entity, OneToMany, PrimaryGeneratedColumn,
    type Relation,
} from 'typeorm';
import { Boleto } from '../../boletos/entities/boleto.entity.js';
import { BaseEntity } from '../../common/entities/base.entity.js';

@Entity('clientes')
export class Cliente extends BaseEntity {
    @PrimaryGeneratedColumn()
    idCliente: number;

    @Column({ type: 'varchar', length: 100 })
    nombres: string;

    @Column({ type: 'varchar', length: 100 })
    paterno: string;

    @Column({ type: 'varchar', length: 100 })
    materno: string;

    @Column({ type: 'varchar', length: 150 })
    email: string;

    @OneToMany('Boleto', 'cliente')
    boletos: Relation<Boleto[]>;
}