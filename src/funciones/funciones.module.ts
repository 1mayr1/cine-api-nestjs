import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PeliculasModule } from '../peliculas/peliculas.module.js';
import { SalasModule } from '../salas/salas.module.js';
import { Funcion } from './entities/funcione.entity.js';
import { FuncionesController } from './funciones.controller.js';
import { FuncionesService } from './funciones.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Funcion]),
    SalasModule,
    PeliculasModule,
  ],
  controllers: [FuncionesController],
  providers: [FuncionesService],
  exports: [TypeOrmModule],
})
export class FuncionesModule {}