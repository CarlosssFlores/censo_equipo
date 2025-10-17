import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,
  ) {}

  findAll() {
    return this.usuarioRepo.find({ relations: ['tipoUsuario'] });
  }

  findOne(id: number) {
    return this.usuarioRepo.findOne({
      where: { id },
      relations: ['tipoUsuario'],
    });
  }

  create(data: CreateUsuarioDto) {
    const nuevo = this.usuarioRepo.create(data);
    return this.usuarioRepo.save(nuevo);
  }

  async update(id: number, data: UpdateUsuarioDto) {
    await this.usuarioRepo.update(id, data);
    return this.findOne(id);
  }

  delete(id: number) {
    return this.usuarioRepo.delete(id);
  }
}
