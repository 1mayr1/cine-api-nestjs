import {
    Column,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    type Relation,
} from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import type { Funcion } from '../../funciones/entities/funcione.entity.js';

@Entity('salas')
export class Sala extends BaseEntity {
    @PrimaryGeneratedColumn()
    idSala: number;

    @Column({ type: 'varchar', length: 100 })
    nombre: string;

    @Column({ type: 'int' })
    capacidad: number;

    @Column({ type: 'varchar', length: 10 })
    tipo: string; // '2D', '3D', 'IMAX'

    @OneToMany('Funcion', 'sala')
    funciones: Relation<Funcion[]>;
}