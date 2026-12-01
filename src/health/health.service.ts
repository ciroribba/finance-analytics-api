import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { HealthResponseDto } from './dto/health-response.dto';

@Injectable()
export class HealthService {
  constructor(private readonly configService: ConfigService) {}

  getHealth(): HealthResponseDto {
    return {
      status: 'ok',
      service: this.configService.getOrThrow<string>('APP_NAME'),
      version: this.configService.getOrThrow<string>('APP_VERSION'),
      environment: this.configService.get<string>('NODE_ENV', 'development'),
      dataSource: 'synthetic',
      timestamp: new Date().toISOString(),
    };
  }
}
