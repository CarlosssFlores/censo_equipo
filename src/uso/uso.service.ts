import { Injectable } from '@nestjs/common';
import { CreateUsoDto } from './dto/create-uso.dto';
import { UpdateUsoDto } from './dto/update-uso.dto';

@Injectable()
export class UsoService {
  create(createUsoDto: CreateUsoDto) {
    return 'This action adds a new uso';
  }

  findAll() {
    return `This action returns all uso`;
  }

  findOne(id: number) {
    return `This action returns a #${id} uso`;
  }

  update(id: number, updateUsoDto: UpdateUsoDto) {
    return `This action updates a #${id} uso`;
  }

  remove(id: number) {
    return `This action removes a #${id} uso`;
  }
}
