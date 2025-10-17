import { Test, TestingModule } from '@nestjs/testing';
import { UsoController } from './uso.controller';
import { UsoService } from './uso.service';

describe('UsoController', () => {
  let controller: UsoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsoController],
      providers: [UsoService],
    }).compile();

    controller = module.get<UsoController>(UsoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
