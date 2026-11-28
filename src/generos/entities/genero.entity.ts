import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';

@Entity('generos')
export class Genero extends BaseEntity {
    @PrimaryGeneratedColumn()
    idGenero: number;

    @Column({ type: 'varchar', length: 100 })
    nombre: string;

    @Column({ type: 'varchar', length: 255 })
    descripcion: string;

    @ManyToMany(() => Pelicula, (pelicula) => pelicula.generos)
    peliculas: Pelicula[];
}