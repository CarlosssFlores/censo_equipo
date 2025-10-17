import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TipoUsuarioModule } from './tipo_usuario/tipo_usuario.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { MovimientoModule } from './movimiento/movimiento.module';
import { EquipoModule } from './equipo/equipo.module';
import { SistemaModule } from './operativo/sistema/sistema.module';
import { UsoModule } from './uso/uso.module';
import { EstadoModule } from './estado/estado.module';
import { MarcaModule } from './marca/marca.module';
import { TipoEquipoModule } from './tipo_equipo/tipo_equipo.module';

@Module({
  imports: [TipoUsuarioModule, UsuariosModule, MovimientoModule, EquipoModule, SistemaModule, UsoModule, EstadoModule, MarcaModule, TipoEquipoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
