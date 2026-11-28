import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    type Relation,
} from 'typeorm';
import { Cliente } from '../../clientes/entities/cliente.entity.js';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Funcion } from '../../funciones/entities/funcione.entity.js';

@Entity('boletos')
export class Boleto extends BaseEntity {
    @PrimaryGeneratedColumn()
    idBoleto: number;

    @Column({ type: 'int' })
    idFuncion: number;

    @Column({ type: 'int' })
    idCliente: number;

    @Column({ type: 'int' })
    numeroAsiento: number;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    precioPagado: number;

    @ManyToOne(() => Funcion, (funcion) => funcion.boletos)
    @JoinColumn({ name: 'idFuncion' })
    funcion: Relation<Funcion>;

    @ManyToOne(() => Cliente, (cliente) => cliente.boletos)
    @JoinColumn({ name: 'idCliente' })
    cliente: Relation<Cliente>;
}