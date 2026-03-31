import { IsDateString, IsInt, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSessaoDto {
  @ApiProperty({ example: '2026-04-10T19:00:00.000Z' })
  @IsDateString()
  dataInicio: string;

  @ApiProperty({ example: 25.5 })
  @IsNumber()
  valorIngresso: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  filmeId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  salaId: number;
}
