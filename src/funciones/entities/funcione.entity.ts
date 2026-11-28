import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    type Relation,
} from 'typeorm';
import type { Boleto } from '../../boletos/entities/boleto.entity.js';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';
import { Sala } from '../../salas/entities/sala.entity.js';

@Entity('funciones')
export class Funcion extends BaseEntity {
    @PrimaryGeneratedColumn()
    idFuncion: number;

    @Column({ type: 'int' })
    idSala: number;

    @Column({ type: 'int' })
    idPelicula: number;

    @Column({ type: 'timestamp' })
    fechaHora: Date;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    precio: number;

    @ManyToOne(() => Sala, (sala) => sala.funciones)
    @JoinColumn({ name: 'idSala' })
    sala: Relation<Sala>;

    @ManyToOne(() => Pelicula, (pelicula) => pelicula.funciones)
    @JoinColumn({ name: 'idPelicula' })
    pelicula: Relation<Pelicula>;

    @OneToMany('Boleto', 'funcion')
    boletos: Relation<Boleto[]>;
}