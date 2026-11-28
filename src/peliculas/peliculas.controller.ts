import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AssignGenerosDto } from './dto/assign-generos.dto.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { PeliculasService } from './peliculas.service.js';

@ApiTags('Películas')
@Controller('peliculas')
export class PeliculasController {
  constructor(private readonly peliculasService: PeliculasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una película (el género es opcional)' })
  @ApiResponse({ status: 201, description: 'Película creada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 404, description: 'Alguno de los géneros no existe' })
  create(@Body() createPeliculaDto: CreatePeliculaDto) {
    return this.peliculasService.create(createPeliculaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las películas (incluye sus géneros)' })
  @ApiResponse({ status: 200, description: 'Lista de películas' })
  findAll() {
    return this.peliculasService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obtener película por id (incluye sus géneros y sus funciones)',
  })
  @ApiResponse({ status: 200, description: 'Película encontrada' })
  @ApiResponse({ status: 404, description: 'Película no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar los datos de una película' })
  @ApiResponse({ status: 200, description: 'Película actualizada' })
  @ApiResponse({ status: 404, description: 'Película o género no encontrado' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePeliculaDto: UpdatePeliculaDto,
  ) {
    return this.peliculasService.update(id, updatePeliculaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una película' })
  @ApiResponse({ status: 200, description: 'Película eliminada' })
  @ApiResponse({ status: 404, description: 'Película no encontrada' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.remove(id);
  }

  @Post(':id/generos')
  @ApiOperation({ summary: 'Asignar uno o más géneros a la película' })
  @ApiResponse({ status: 201, description: 'Géneros asignados' })
  @ApiResponse({ status: 404, description: 'Película o género no encontrado' })
  assignGeneros(
    @Param('id', ParseIntPipe) id: number,
    @Body() assignGenerosDto: AssignGenerosDto,
  ) {
    return this.peliculasService.assignGeneros(id, assignGenerosDto);
  }

  @Delete(':id/generos/:idGenero')
  @ApiOperation({ summary: 'Quitar un género de la película' })
  @ApiResponse({ status: 200, description: 'Género quitado de la película' })
  @ApiResponse({ status: 404, description: 'Película o género no encontrado' })
  removeGenero(
    @Param('id', ParseIntPipe) id: number,
    @Param('idGenero', ParseIntPipe) idGenero: number,
  ) {
    return this.peliculasService.removeGenero(id, idGenero);
  }
}