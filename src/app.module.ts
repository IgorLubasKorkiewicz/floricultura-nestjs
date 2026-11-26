import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { PerfisModule } from './perfis/perfis.module.js';
import { ProdutosModule } from './produtos/produtos.module.js';
import { PedidosModule } from './pedidos/pedidos.module.js';
import { RelatoriosModule } from './relatorios/relatorios.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsuariosModule,
    PerfisModule,
    ProdutosModule,
    PedidosModule,
    RelatoriosModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }