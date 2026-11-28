import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientesModule } from '../clientes/clientes.module.js';
import { FuncionesModule } from '../funciones/funciones.module.js';
import { BoletosController } from './boletos.controller.js';
import { BoletosService } from './boletos.service.js';
import { Boleto } from './entities/boleto.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Boleto]),
    FuncionesModule,
    ClientesModule,
  ],
  controllers: [BoletosController],
  providers: [BoletosService],
})
export class BoletosModule {}