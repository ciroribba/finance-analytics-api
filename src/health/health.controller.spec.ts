import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';
import type { HealthResponseDto } from './dto/health-response.dto';

describe('HealthController', () => {
  let controller: HealthController;

  const mockResponse: HealthResponseDto = {
    status: 'ok',
    service: 'finance-analytics-api',
    version: '0.1.0',
    environment: 'test',
    dataSource: 'synthetic',
    timestamp: '2026-12-01T12:00:00.000Z',
  };

  const mockHealthService = {
    getHealth: jest.fn().mockReturnValue(mockResponse),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        {
          provide: HealthService,
          useValue: mockHealthService,
        },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should delegate the request to HealthService', () => {
    const result = controller.getHealth();

    expect(mockHealthService.getHealth).toHaveBeenCalledTimes(1);
    expect(result).toEqual(mockResponse);
  });
});
