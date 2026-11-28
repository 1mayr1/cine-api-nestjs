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
import { CreateFuncionDto } from './dto/create-funcione.dto.js';
import { UpdateFuncionDto } from './dto/update-funcione.dto.js';
import { FuncionesService } from './funciones.service.js';

@ApiTags('Funciones')
@Controller('funciones')
export class FuncionesController {
  constructor(private readonly funcionesService: FuncionesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una función (necesita idSala e idPelicula existentes)' })
  @ApiResponse({ status: 201, description: 'Función creada exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 404, description: 'Sala o película no encontrada' })
  create(@Body() createFuncionDto: CreateFuncionDto) {
    return this.funcionesService.create(createFuncionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las funciones (incluye su sala y su película)' })
  @ApiResponse({ status: 200, description: 'Lista de funciones' })
  findAll() {
    return this.funcionesService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obtener una función por id (incluye sala,película y sus boletos vendidos)',
  })
  @ApiResponse({ status: 200, description: 'Función encontrada' })
  @ApiResponse({ status: 404, description: 'Función no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.funcionesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una función' })
  @ApiResponse({ status: 200, description: 'Función actualizada' })
  @ApiResponse({ status: 404, description: 'Función, sala o película no encontrada' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFuncionDto: UpdateFuncionDto,
  ) {
    return this.funcionesService.update(id, updateFuncionDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una función' })
  @ApiResponse({ status: 200, description: 'Función eliminada' })
  @ApiResponse({ status: 404, description: 'Función no encontrada' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.funcionesService.remove(id);
  }
}