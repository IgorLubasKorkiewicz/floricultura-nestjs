import { Controller, Get, Query } from '@nestjs/common';
import { RelatoriosService } from './relatorios.service.js';

@Controller('relatorios')
export class RelatoriosController {
  constructor(private relatorios: RelatoriosService) { }

  @Get('pedidos-detalhados')
  pedidos(@Query('apenasPendentes') apenasPendentes?: string) {
    return this.relatorios.pedidosDetalhados(apenasPendentes === 'true');
  }

  @Get('dashboard')
  dashboard() {
    return this.relatorios.dashboard();
  }
}