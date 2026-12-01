import { ApiProperty } from '@nestjs/swagger';

export class HealthResponseDto {
  @ApiProperty({ example: 'ok', enum: ['ok'] })
  status!: 'ok';

  @ApiProperty({ example: 'finance-analytics-api' })
  service!: string;

  @ApiProperty({ example: '0.1.0' })
  version!: string;

  @ApiProperty({ example: 'development' })
  environment!: string;

  @ApiProperty({
    example: 'synthetic',
    enum: ['synthetic'],
  })
  dataSource!: 'synthetic';

  @ApiProperty({
    example: '2026-12-01T13:00:00.000Z',
    format: 'date-time',
  })
  timestamp!: string;
}
