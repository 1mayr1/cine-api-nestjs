import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateGeneroDto {
    @ApiProperty({ example: 'Ciencia Ficción' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nombre: string;

    @ApiProperty({ example: 'Estas películas estan basadas en viajes espaciales o futuros distópicos' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    descripcion: string;
}