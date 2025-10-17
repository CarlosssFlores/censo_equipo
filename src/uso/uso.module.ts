import { Module } from '@nestjs/common';
import { UsoService } from './uso.service';
import { UsoController } from './uso.controller';

@Module({
  controllers: [UsoController],
  providers: [UsoService],
})
export class UsoModule {}
