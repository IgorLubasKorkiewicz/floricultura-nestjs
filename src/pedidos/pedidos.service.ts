import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePedidoDto } from './dto/create-pedido.dto.js';

const USUARIO_PUBLICO = { id: true, nome: true, email: true } as const;

@Injectable()
export class PedidosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePedidoDto) {
    const qtd = dto.quantidade ?? 1;

    const [usuario, produto] = await Promise.all([
      this.prisma.usuario.findUnique({ where: { id: dto.usuarioId } }),
      this.prisma.produto.findUnique({ where: { id: dto.produtoId } }),
    ]);
    if (!usuario) throw new NotFoundException('Usuário não encontrado');
    if (!produto) throw new NotFoundException('Produto não encontrado');

    return this.prisma.$transaction(async (tx) => {
      const resultado = await tx.produto.updateMany({
        where: { id: dto.produtoId, estoque: { gte: qtd } },
        data: { estoque: { decrement: qtd } },
      });

      if (resultado.count === 0) {
        throw new BadRequestException('Produto sem estoque disponível');
      }

      return tx.pedido.create({
        data: {
          usuarioId: dto.usuarioId,
          produtoId: dto.produtoId,
          quantidade: qtd,
        },
        include: { produto: true, usuario: { select: USUARIO_PUBLICO } },
      });
    });
  }

  findAll() {
    return this.prisma.pedido.findMany({
      include: { produto: true, usuario: { select: USUARIO_PUBLICO } },
      orderBy: { dataPedido: 'desc' },
    });
  }

  async findOne(id: number) {
    const pedido = await this.prisma.pedido.findUnique({
      where: { id },
      include: { produto: true, usuario: { select: USUARIO_PUBLICO } },
    });
    if (!pedido) {
      throw new NotFoundException(`Pedido ${id} não encontrado`);
    }
    return pedido;
  }

  async entregar(id: number) {
    const pedido = await this.findOne(id);
    if (pedido.dataEntrega) {
      throw new BadRequestException('Este pedido já foi entregue');
    }

    return this.prisma.pedido.update({
      where: { id },
      data: { dataEntrega: new Date() },
      include: { produto: true, usuario: { select: USUARIO_PUBLICO } },
    });
  }

  async remove(id: number) {
    const pedido = await this.findOne(id);

    return this.prisma.$transaction(async (tx) => {
      if (!pedido.dataEntrega) {
        await tx.produto.update({
          where: { id: pedido.produtoId },
          data: { estoque: { increment: pedido.quantidade } },
        });
      }
      return tx.pedido.delete({ where: { id } });
    });
  }
}
