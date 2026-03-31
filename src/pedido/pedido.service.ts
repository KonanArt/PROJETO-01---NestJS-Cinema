import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';

@Injectable()
export class PedidoService {
  constructor(private prisma: PrismaService) {}

  async create(createPedidoDto: CreatePedidoDto) {
    const { ingressosIds } = createPedidoDto;

    // 🔍 Buscar ingressos
    const ingressos = await this.prisma.ingresso.findMany({
      where: {
        id: { in: ingressosIds },
      },
    });

    if (ingressos.length !== ingressosIds.length) {
      throw new NotFoundException('Algum ingresso não foi encontrado');
    }

    const valorTotal = ingressos.reduce(
      (total, ingresso) => total + ingresso.valorPago,
      0,
    );

    return this.prisma.pedido.create({
      data: {
        valorTotal,
        ingressos: {
          connect: ingressosIds.map((id) => ({ id })),
        },
      },
      include: {
        ingressos: true,
      },
    });
  }

  async findAll() {
    return this.prisma.pedido.findMany({
      include: {
        ingressos: true,
      },
    });
  }

  async findOne(id: number) {
    const pedido = await this.prisma.pedido.findUnique({
      where: { id },
      include: {
        ingressos: true,
      },
    });

    if (!pedido) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return pedido;
  }
}
