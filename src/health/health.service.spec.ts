import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { HealthService } from './health.service';

describe('HealthService', () => {
  let service: HealthService;

  const mockConfigService = {
    getOrThrow: jest.fn((key: string) => {
      const config: Record<string, string> = {
        APP_NAME: 'finance-analytics-api',
        APP_VERSION: '0.1.0',
      };

      if (!(key in config)) {
        throw new Error(`Missing configuration: ${key}`);
      }

      return config[key];
    }),
    get: jest.fn((key: string, defaultValue?: string) => {
      return key === 'NODE_ENV' ? 'test' : defaultValue;
    }),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HealthService,
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<HealthService>(HealthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return the expected health status', () => {
    const result = service.getHealth();

    expect(result).toMatchObject({
      status: 'ok',
      service: 'finance-analytics-api',
      version: '0.1.0',
      environment: 'test',
      dataSource: 'synthetic',
    });
  });

  it('should return a valid ISO timestamp', () => {
    const result = service.getHealth();

    expect(new Date(result.timestamp).toISOString()).toBe(result.timestamp);
  });
});
