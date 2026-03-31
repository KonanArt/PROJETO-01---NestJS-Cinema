import { IsInt, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateIngressoDto {
  @ApiProperty({ example: 'Meia' })
  @IsString()
  tipo: string;

  @ApiProperty({ example: 12.5 })
  @IsNumber()
  valorPago: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  sessaoId: number;
}
