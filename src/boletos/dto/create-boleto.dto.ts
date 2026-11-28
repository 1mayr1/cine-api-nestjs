import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, Min } from 'class-validator';

export class CreateBoletoDto {
    @ApiProperty({ example: 1 })
    @IsInt()
    @Min(1)
    idFuncion: number;

    @ApiProperty({ example: 1 })
    @IsInt()
    @Min(1)
    idCliente: number;

    @ApiProperty({ example: 15 })
    @IsInt()
    @Min(1)
    numeroAsiento: number;

    @ApiPropertyOptional({
        example: 45.5,
        description: 'Opcional,si no se envía, se toma el precio de la función',
    })
    @IsOptional()
    @IsNumber()
    @Min(0)
    precioPagado?: number;
}