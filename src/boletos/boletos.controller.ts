import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards, 
} from '@nestjs/common';
import {
  ApiBearerAuth, 
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'; 
import { BoletosService } from './boletos.service.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';

@ApiTags('Boletos')
@ApiBearerAuth()          
@UseGuards(JwtAuthGuard)  
@Controller('boletos')
export class BoletosController {
  constructor(private readonly boletosService: BoletosService) {}

  @Post()
  @ApiOperation({ summary: 'Vender un boleto (requiere idFuncion e idCliente existentes)' })
  @ApiResponse({ status: 201, description: 'Boleto vendido exitosamente' })
  @ApiResponse({ status: 400, description: 'Asiento ocupado o fuera de rango' })
  @ApiResponse({ status: 404, description: 'Función o cliente no encontrado' })
  create(@Body() createBoletoDto: CreateBoletoDto) {
    return this.boletosService.create(createBoletoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar los boletos' })
  @ApiResponse({ status: 200, description: 'Lista de boletos' })
  findAll() {
    return this.boletosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un boleto por id (incluye función y cliente)' })
  @ApiResponse({ status: 200, description: 'Boleto encontrado' })
  @ApiResponse({ status: 404, description: 'Boleto no encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.boletosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un boleto (nro de asiento o precio pagado)' })
  @ApiResponse({ status: 200, description: 'Boleto actualizado' })
  @ApiResponse({ status: 400, description: 'Asiento ocupado o fuera de rango' })
  @ApiResponse({ status: 404, description: 'Boleto, función o cliente no encontrado' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBoletoDto: UpdateBoletoDto,
  ) {
    return this.boletosService.update(id, updateBoletoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un boleto' })
  @ApiResponse({ status: 200, description: 'Boleto anulado' })
  @ApiResponse({ status: 404, description: 'Boleto no encontrado' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.boletosService.remove(id);
  }
}