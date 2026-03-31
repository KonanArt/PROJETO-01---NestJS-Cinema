import { IsNumber, IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLancheComboDto {
  @ApiProperty({ example: 'Combo Pipoca' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'Pipoca grande + refrigerante' })
  @IsString()
  descricao: string;

  @ApiProperty({ example: 20.0 })
  @IsNumber()
  preco: number;
}
