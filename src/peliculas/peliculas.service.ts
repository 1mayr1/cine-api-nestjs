import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Genero } from '../generos/entities/genero.entity.js';
import { AssignGenerosDto } from './dto/assign-generos.dto.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { Pelicula } from './entities/pelicula.entity.js';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula)
    private readonly peliculaRepository: Repository<Pelicula>,
    @InjectRepository(Genero)
    private readonly generoRepository: Repository<Genero>,
  ) {}

  private async buscarGenerosValidos(idGeneros: number[]): Promise<Genero[]> {
    const idsUnicos = [...new Set(idGeneros)];
    const generos = await this.generoRepository.findBy({
      idGenero: In(idsUnicos),
    });

    if (generos.length !== idsUnicos.length) {
      const encontrados = generos.map((g) => g.idGenero);
      const faltantes = idsUnicos.filter((id) => !encontrados.includes(id));
      throw new NotFoundException(
        `Los siguientes géneros no existen: ${faltantes.join(', ')}`,
      );
    }
    return generos;
  }

  async create(createPeliculaDto: CreatePeliculaDto): Promise<Pelicula> {
    const { idGeneros, ...datosPelicula } = createPeliculaDto;
    const pelicula = this.peliculaRepository.create(datosPelicula);

    if (idGeneros && idGeneros.length > 0) {
      pelicula.generos = await this.buscarGenerosValidos(idGeneros);
    }

    return await this.peliculaRepository.save(pelicula);
  }

  async findAll(): Promise<Pelicula[]> {
    return await this.peliculaRepository.find({
      relations: {generos: true},
    });
  }

  async findOne(id: number): Promise<Pelicula> {
    const pelicula = await this.peliculaRepository.findOne({
      where: { idPelicula: id },
      relations: {generos: true, funciones: true},
    });
    if (!pelicula) {
      throw new NotFoundException(`La película con id ${id} no existe`);
    }
    return pelicula;
  }

  async update(
    id: number,
    updatePeliculaDto: UpdatePeliculaDto,
  ): Promise<Pelicula> {
    const pelicula = await this.findOne(id);
    const { idGeneros, ...datosPelicula } = updatePeliculaDto;

    Object.assign(pelicula, datosPelicula);

    if (idGeneros !== undefined) {
      pelicula.generos =
        idGeneros.length > 0 ? await this.buscarGenerosValidos(idGeneros) : [];
    }

    return await this.peliculaRepository.save(pelicula);
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);
    await this.peliculaRepository.softDelete(id);
    return { message: `La película con id ${id} fue eliminada correctamente` };
  }

  async assignGeneros(
    id: number,
    assignGenerosDto: AssignGenerosDto,
  ): Promise<Pelicula> {
    const pelicula = await this.findOne(id);
    const nuevosGeneros = await this.buscarGenerosValidos(
      assignGenerosDto.idGeneros,
    );

    const mapaGeneros = new Map<number, Genero>();
    for (const g of pelicula.generos) mapaGeneros.set(g.idGenero, g);
    for (const g of nuevosGeneros) mapaGeneros.set(g.idGenero, g);

    pelicula.generos = Array.from(mapaGeneros.values());
    return await this.peliculaRepository.save(pelicula);
  }

  async removeGenero(id: number, idGenero: number): Promise<Pelicula> {
    const pelicula = await this.findOne(id);

    const generoExiste = await this.generoRepository.findOne({
      where: { idGenero },
    });
    if (!generoExiste) {
      throw new NotFoundException(`El género con id ${idGenero} no existe`);
    }

    pelicula.generos = pelicula.generos.filter((g) => g.idGenero !== idGenero);
    return await this.peliculaRepository.save(pelicula);
  }
}