import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateClienteDto {
    @ApiProperty({ example: 'Carlos Alberto' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nombres: string;

    @ApiProperty({ example: 'Mendoza' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    paterno: string;

    @ApiProperty({ example: 'Quispe' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    materno: string;

    @ApiProperty({ example: 'carlos.mendoza@ejemplo.com' })
    @IsEmail({}, { message: 'El formato del correo electrónico no es válido' })
    @IsNotEmpty()
    @MaxLength(150)
    email: string;
}