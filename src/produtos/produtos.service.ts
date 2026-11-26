import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { codigoPrisma } from '../common/prisma-errors.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProdutoDto } from './dto/create-produto.dto.js';
import { UpdateProdutoDto } from './dto/update-produto.dto.js';

@Injectable()
export class ProdutosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateProdutoDto) {
    try {
      return await this.prisma.produto.create({ data: dto });
    } catch (erro) {
      if (codigoPrisma(erro) === 'P2002') {
        throw new ConflictException('Já existe um produto com este código');
      }
      throw erro;
    }
  }

  findAll(nome?: string) {
    return this.prisma.produto.findMany({
      where: nome
        ? { nome: { contains: nome, mode: 'insensitive' } }
        : undefined,
      orderBy: { nome: 'asc' },
    });
  }

  async findOne(id: number) {
    const produto = await this.prisma.produto.findUnique({ where: { id } });
    if (!produto) throw new NotFoundException(`Produto ${id} não encontrado`);
    return produto;
  }

  async update(id: number, dto: UpdateProdutoDto) {
    await this.findOne(id);
    try {
      return await this.prisma.produto.update({ where: { id }, data: dto });
    } catch (erro) {
      if (codigoPrisma(erro) === 'P2002') {
        throw new ConflictException('Já existe um produto com este código');
      }
      throw erro;
    }
  }

  async remove(id: number) {
    await this.findOne(id);
    const total = await this.prisma.pedido.count({ where: { produtoId: id } });
    if (total > 0) {
      throw new ConflictException(
        'Produto possui pedidos registrados e não pode ser excluído',
      );
    }
    return this.prisma.produto.delete({ where: { id } });
  }
}
