import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GenerosModule } from '../generos/generos.module.js';
import { Pelicula } from './entities/pelicula.entity.js';
import { PeliculasController } from './peliculas.controller.js';
import { PeliculasService } from './peliculas.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Pelicula]), GenerosModule],
  controllers: [PeliculasController],
  providers: [PeliculasService],
  exports: [TypeOrmModule],
})
export class PeliculasModule {}