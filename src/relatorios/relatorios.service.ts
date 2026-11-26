import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class RelatoriosService {
  constructor(private prisma: PrismaService) {}

  pedidosDetalhados(apenasPendentes: boolean) {
    return this.prisma.pedido.findMany({
      where: apenasPendentes ? { dataEntrega: null } : undefined,
      include: {
        usuario: {
          select: {
            id: true,
            nome: true,
            email: true,
            perfil: true,
          },
        },
        produto: true,
      },
      orderBy: { dataPedido: 'desc' },
    });
  }

  async dashboard() {
    const [usuarios, perfis, produtos, pedidos, pendentes, estoque] =
      await Promise.all([
        this.prisma.usuario.count(),
        this.prisma.perfil.count(),
        this.prisma.produto.count(),
        this.prisma.pedido.count(),
        this.prisma.pedido.count({ where: { dataEntrega: null } }),
        this.prisma.produto.aggregate({ _sum: { estoque: true } }),
      ]);

    return {
      totalUsuarios: usuarios,
      totalPerfis: perfis,
      totalProdutos: produtos,
      totalPedidos: pedidos,
      pedidosPendentes: pendentes,
      unidadesEmEstoque: estoque._sum.estoque ?? 0,
    };
  }
}
