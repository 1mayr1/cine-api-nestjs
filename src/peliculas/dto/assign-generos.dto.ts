import { ApiProperty } from '@nestjs/swagger';
import { ArrayNotEmpty, IsArray, IsInt } from 'class-validator';

export class AssignGenerosDto {
    @ApiProperty({ example: [1, 2], type: [Number] })
    @IsArray()
    @ArrayNotEmpty()
    @IsInt({ each: true })
    idGeneros: number[];
}