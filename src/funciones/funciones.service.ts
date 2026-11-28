import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pelicula } from '../peliculas/entities/pelicula.entity.js';
import { Sala } from '../salas/entities/sala.entity.js';
import { CreateFuncionDto } from './dto/create-funcione.dto.js';
import { UpdateFuncionDto } from './dto/update-funcione.dto.js';
import { Funcion } from './entities/funcione.entity.js';

@Injectable()
export class FuncionesService {
  constructor(
    @InjectRepository(Funcion)
    private readonly funcionRepository: Repository<Funcion>,
    @InjectRepository(Sala)
    private readonly salaRepository: Repository<Sala>,
    @InjectRepository(Pelicula)
    private readonly peliculaRepository: Repository<Pelicula>,
  ) {}

  async create(createFuncionDto: CreateFuncionDto): Promise<Funcion> {
    const sala = await this.salaRepository.findOne({
      where: { idSala: createFuncionDto.idSala },
    });
    if (!sala) {
      throw new NotFoundException(
        `La sala con id ${createFuncionDto.idSala} no existe`,
      );
    }

    const pelicula = await this.peliculaRepository.findOne({
      where: { idPelicula: createFuncionDto.idPelicula },
    });
    if (!pelicula) {
      throw new NotFoundException(
        `La película con id ${createFuncionDto.idPelicula} no existe`,
      );
    }

    const funcion = this.funcionRepository.create({
      ...createFuncionDto,
      fechaHora: new Date(createFuncionDto.fechaHora),
    });

    return await this.funcionRepository.save(funcion);
  }

  async findAll(): Promise<Funcion[]> {
    return await this.funcionRepository.find({
      relations: { sala: true, pelicula: true },
    });
  }

  async findOne(id: number): Promise<Funcion> {
    const funcion = await this.funcionRepository.findOne({
      where: { idFuncion: id },
      relations: { sala: true, pelicula: true, boletos: true },  
    });
    if (!funcion) {
      throw new NotFoundException(`La función con id ${id} no existe`);
    }
    return funcion;
  }

  async update(
    id: number,
    updateFuncionDto: UpdateFuncionDto,
  ): Promise<Funcion> {
    const funcion = await this.findOne(id);

    if (updateFuncionDto.idSala !== undefined) {
      const sala = await this.salaRepository.findOne({
        where: { idSala: updateFuncionDto.idSala },
      });
      if (!sala) {
        throw new NotFoundException(
          `La sala con id ${updateFuncionDto.idSala} no existe`,
        );
      }
      funcion.sala = sala;
    }

    if (updateFuncionDto.idPelicula !== undefined) {
      const pelicula = await this.peliculaRepository.findOne({
        where: { idPelicula: updateFuncionDto.idPelicula },
      });
      if (!pelicula) {
        throw new NotFoundException(
          `La película con id ${updateFuncionDto.idPelicula} no existe`,
        );
      }
      funcion.pelicula = pelicula;
    }

    if (updateFuncionDto.fechaHora !== undefined) {
      funcion.fechaHora = new Date(updateFuncionDto.fechaHora);
    }

    if (updateFuncionDto.precio !== undefined) {
      funcion.precio = updateFuncionDto.precio;
    }

    return await this.funcionRepository.save(funcion);
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);
    await this.funcionRepository.softDelete(id);
    return { message: `La función con id ${id} fue eliminada correctamente` };
  }
}