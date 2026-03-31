import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';

@Injectable()
export class GeneroService {
  constructor(private prisma: PrismaService) {}

  async create(createGeneroDto: CreateGeneroDto) {
    return this.prisma.genero.create({
      data: createGeneroDto,
    });
  }

  async findAll() {
    return this.prisma.genero.findMany();
  }

  async findOne(id: number) {
    return this.prisma.genero.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateGeneroDto: UpdateGeneroDto) {
    return this.prisma.genero.update({
      where: { id },
      data: updateGeneroDto,
    });
  }

  async remove(id: number) {
    return this.prisma.genero.delete({
      where: { id },
    });
  }
}
