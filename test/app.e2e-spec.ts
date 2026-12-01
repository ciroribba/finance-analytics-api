import { Test, TestingModule } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import request from 'supertest';
import type { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import type { HealthResponseDto } from '../src/health/dto/health-response.dto';

describe('Health API (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(ConfigService)
      .useValue(
        new ConfigService({
          APP_NAME: 'finance-analytics-api',
          APP_VERSION: '0.1.0',
          NODE_ENV: 'test',
        }),
      )
      .compile();

    app = moduleFixture.createNestApplication();

    app.setGlobalPrefix('api/v1');

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/v1/health should return HTTP 200', async () => {
    await request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect('Content-Type', /json/);
  });

  it('should return the expected health contract', async () => {
    return await request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect(({ body }) => {
        const response = body as HealthResponseDto;

        expect(typeof response.timestamp).toBe('string');

        expect(new Date(response.timestamp).toISOString()).toBe(
          response.timestamp,
        );

        expect(response).toEqual({
          status: 'ok',
          service: 'finance-analytics-api',
          version: '0.1.0',
          environment: 'test',
          dataSource: 'synthetic',
          timestamp: response.timestamp,
        });
      });
  });

  it('should return HTTP 404 for an unknown route', async () => {
    await request(app.getHttpServer()).get('/api/v1/unknown').expect(404);
  });
});
