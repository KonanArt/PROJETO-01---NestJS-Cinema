import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { GeneroModule } from './genero/genero.module';
import { FilmeModule } from './filme/filme.module';
import { SalaModule } from './sala/sala.module';
import { SessaoModule } from './sessao/sessao.module';
import { IngressoModule } from './ingresso/ingresso.module';
import { LancheComboModule } from './lanche-combo/lanche-combo.module';
import { PedidoModule } from './pedido/pedido.module';

@Module({
  imports: [PrismaModule, GeneroModule, FilmeModule, SalaModule, SessaoModule, IngressoModule, LancheComboModule, PedidoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
