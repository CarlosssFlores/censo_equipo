import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsoService } from './uso.service';
import { CreateUsoDto } from './dto/create-uso.dto';
import { UpdateUsoDto } from './dto/update-uso.dto';

@Controller('uso')
export class UsoController {
  constructor(private readonly usoService: UsoService) {}

  @Post()
  create(@Body() createUsoDto: CreateUsoDto) {
    return this.usoService.create(createUsoDto);
  }

  @Get()
  findAll() {
    return this.usoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUsoDto: UpdateUsoDto) {
    return this.usoService.update(+id, updateUsoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usoService.remove(+id);
  }
}
