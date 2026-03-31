import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFilmeDto {
  @ApiProperty({ example: 'Vingadores' })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({ example: 120 })
  @IsInt()
  duracao: number;

  @ApiProperty({ example: '14 anos' })
  @IsString()
  classificacaoEtaria: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  generoId: number;
}
