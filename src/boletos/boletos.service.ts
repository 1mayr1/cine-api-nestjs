import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Cliente } from '../clientes/entities/cliente.entity.js';
import { Funcion } from '../funciones/entities/funcione.entity.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';
import { Boleto } from './entities/boleto.entity.js';

@Injectable()
export class BoletosService {
  constructor(
    @InjectRepository(Boleto)
    private readonly boletoRepository: Repository<Boleto>,
    @InjectRepository(Funcion)
    private readonly funcionRepository: Repository<Funcion>,
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  private async validarVentaBoleto(
    idFuncion: number,
    idCliente: number,
    numeroAsiento: number,
    idBoletoExcluir?: number,
  ): Promise<{ funcion: Funcion; cliente: Cliente }> {
    const funcion = await this.funcionRepository.findOne({
      where: { idFuncion },
      relations: { sala: true },
    });
    if (!funcion) {
      throw new NotFoundException(`La función con id ${idFuncion} no existe`);
    }

    const cliente = await this.clienteRepository.findOne({
      where: { idCliente },
    });
    if (!cliente) {
      throw new NotFoundException(`El cliente con id ${idCliente} no existe`);
    }

    if (numeroAsiento < 1 || numeroAsiento > funcion.sala.capacidad) {
      throw new BadRequestException(
        `El número de asiento ${numeroAsiento} está fuera de rango. La sala "${funcion.sala.nombre}" tiene capacidad de 1 a ${funcion.sala.capacidad}`,
      );
    }

    const boletoOcupado = await this.boletoRepository.findOne({
      where: {
        idFuncion,
        numeroAsiento,
        ...(idBoletoExcluir ? { idBoleto: Not(idBoletoExcluir) } : {}),
      },
    });

    if (boletoOcupado) {
      throw new BadRequestException(
        `El asiento ${numeroAsiento} ya está vendido para la función ${idFuncion}`,
      );
    }

    return { funcion, cliente };
  }

  async create(createBoletoDto: CreateBoletoDto): Promise<Boleto> {
    const { idFuncion, idCliente, numeroAsiento, precioPagado } = createBoletoDto;

    const { funcion } = await this.validarVentaBoleto(
      idFuncion,
      idCliente,
      numeroAsiento,
    );

    const boleto = this.boletoRepository.create({
      idFuncion,
      idCliente,
      numeroAsiento,
      precioPagado: precioPagado !== undefined ? precioPagado : funcion.precio,
    });

    return await this.boletoRepository.save(boleto);
  }

  async findAll(): Promise<Boleto[]> {
    return await this.boletoRepository.find({
      relations: { funcion: true, cliente: true },
    });
  }

  async findOne(id: number): Promise<Boleto> {
    const boleto = await this.boletoRepository.findOne({
      where: { idBoleto: id },
      relations: { funcion: true, cliente: true },
    });
    if (!boleto) {
      throw new NotFoundException(`El boleto con id ${id} no existe`);
    }
    return boleto;
  }

  async update(id: number, updateBoletoDto: UpdateBoletoDto): Promise<Boleto> {
    const boleto = await this.findOne(id);

    const idFuncionFinal = updateBoletoDto.idFuncion ?? boleto.idFuncion;
    const idClienteFinal = updateBoletoDto.idCliente ?? boleto.idCliente;
    const asientoFinal = updateBoletoDto.numeroAsiento ?? boleto.numeroAsiento;

    const { funcion, cliente } = await this.validarVentaBoleto(
      idFuncionFinal,
      idClienteFinal,
      asientoFinal,
      id, 
    );

    boleto.idFuncion = idFuncionFinal;
    boleto.funcion = funcion;
    boleto.idCliente = idClienteFinal;
    boleto.cliente = cliente;
    boleto.numeroAsiento = asientoFinal;

    if (updateBoletoDto.precioPagado !== undefined) {
      boleto.precioPagado = updateBoletoDto.precioPagado;
    }

    return await this.boletoRepository.save(boleto);
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);
    await this.boletoRepository.softDelete(id);
    return { message: `El boleto con id ${id} fue anulado correctamente` };
  }
}