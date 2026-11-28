import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNumber, Min } from 'class-validator';

export class CreateFuncionDto {
    @ApiProperty({ example: 1 })
    @IsInt()
    @Min(1)
    idSala: number;

    @ApiProperty({ example: 1 })
    @IsInt()
    @Min(1)
    idPelicula: number;

    @ApiProperty({ example: '2026-12-01T20:00:00.000Z' })
    @IsDateString()
    fechaHora: string;

    @ApiProperty({ example: 45.5 })
    @IsNumber()
    @Min(0)
    precio: number;
}