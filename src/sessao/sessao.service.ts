import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSessaoDto } from './dto/create-sessao.dto';
import { UpdateSessaoDto } from './dto/update-sessao.dto';

@Injectable()
export class SessaoService {
  constructor(private prisma: PrismaService) {}

  async create(createSessaoDto: CreateSessaoDto) {
    // 🔍 Buscar filme (para pegar duração)
    const filme = await this.prisma.filme.findUnique({
      where: { id: createSessaoDto.filmeId },
    });

    if (!filme) {
      throw new NotFoundException('Filme não encontrado');
    }

    // 🔍 Buscar sessões da mesma sala
    const sessoes = await this.prisma.sessao.findMany({
      where: { salaId: createSessaoDto.salaId },
      include: { filme: true },
    });

    const novoInicio = new Date(createSessaoDto.dataInicio);
    const novoFim = new Date(novoInicio.getTime() + filme.duracao * 60000);

    // 🚫 REGRA: verificar conflito de horário
    for (const s of sessoes) {
      const inicioExistente = s.dataInicio;
      const fimExistente = new Date(
        inicioExistente.getTime() + s.filme.duracao * 60000,
      );

      const conflito = novoInicio < fimExistente && novoFim > inicioExistente;

      if (conflito) {
        throw new BadRequestException(
          'Já existe uma sessão nesse horário para essa sala',
        );
      }
    }

    return this.prisma.sessao.create({
      data: {
        dataInicio: novoInicio,
        valorIngresso: createSessaoDto.valorIngresso,
        filmeId: createSessaoDto.filmeId,
        salaId: createSessaoDto.salaId,
      },
      include: {
        filme: true,
        sala: true,
      },
    });
  }

  async findAll() {
    return this.prisma.sessao.findMany({
      include: {
        filme: true,
        sala: true,
      },
    });
  }

  async findOne(id: number) {
    const sessao = await this.prisma.sessao.findUnique({
      where: { id },
      include: {
        filme: true,
        sala: true,
      },
    });

    if (!sessao) {
      throw new NotFoundException('Sessão não encontrada');
    }

    return sessao;
  }

  async update(id: number, updateSessaoDto: UpdateSessaoDto) {
    const sessao = await this.prisma.sessao.findUnique({
      where: { id },
      include: { filme: true },
    });

    if (!sessao) {
      throw new NotFoundException('Sessão não encontrada');
    }

    // (reaproveita lógica do create, mas simplificado)
    return this.prisma.sessao.update({
      where: { id },
      data: {
        ...updateSessaoDto,
        dataInicio: updateSessaoDto.dataInicio
          ? new Date(updateSessaoDto.dataInicio)
          : undefined,
      },
      include: {
        filme: true,
        sala: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.sessao.delete({
      where: { id },
    });
  }
}
