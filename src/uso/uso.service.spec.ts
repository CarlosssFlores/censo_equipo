import { Test, TestingModule } from '@nestjs/testing';
import { UsoService } from './uso.service';

describe('UsoService', () => {
  let service: UsoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsoService],
    }).compile();

    service = module.get<UsoService>(UsoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
