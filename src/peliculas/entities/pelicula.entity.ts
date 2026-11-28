import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import type { Funcion } from '../../funciones/entities/funcione.entity.js';
import { Genero } from '../../generos/entities/genero.entity.js';

@Entity('peliculas')
export class Pelicula extends BaseEntity {
  @PrimaryGeneratedColumn()
  idPelicula: number;

  @Column({ type: 'varchar', length: 150 })
  titulo: string;

  @Column({ type: 'text' })
  sinopsis: string;

  @Column({ type: 'int' })
  duracionMin: number;

  @Column({ type: 'varchar', length: 10 })
  clasificacion: string; // 'ATP', '+13', '+18'

  @ManyToMany(() => Genero, (genero) => genero.peliculas)
  @JoinTable({
    name: 'pelicula_genero',
    joinColumn: { name: 'idPelicula', referencedColumnName: 'idPelicula' },
    inverseJoinColumn: { name: 'idGenero', referencedColumnName: 'idGenero' },
  })
  generos: Relation<Genero[]>;

  @OneToMany('Funcion', 'pelicula')
  funciones: Relation<Funcion[]>;
}