import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLancheComboDto } from './dto/create-lanche-combo.dto';
import { UpdateLancheComboDto } from './dto/update-lanche-combo.dto';

@Injectable()
export class LancheComboService {
  constructor(private prisma: PrismaService) {}

  async create(createLancheComboDto: CreateLancheComboDto) {
    return this.prisma.lancheCombo.create({
      data: createLancheComboDto,
    });
  }

  async findAll() {
    return this.prisma.lancheCombo.findMany();
  }

  async findOne(id: number) {
    const lanche = await this.prisma.lancheCombo.findUnique({
      where: { id },
    });

    if (!lanche) {
      throw new NotFoundException('Lanche/Combo não encontrado');
    }

    return lanche;
  }

  async update(id: number, updateLancheComboDto: UpdateLancheComboDto) {
    return this.prisma.lancheCombo.update({
      where: { id },
      data: updateLancheComboDto,
    });
  }

  async remove(id: number) {
    return this.prisma.lancheCombo.delete({
      where: { id },
    });
  }
}
