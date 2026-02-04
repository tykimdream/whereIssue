import { IsString, IsEnum, IsOptional, MaxLength } from 'class-validator';

export class CreateReportDto {
  @IsString()
  storeId: string;

  @IsString()
  productId: string;

  @IsEnum(['IN_STOCK', 'SOLD_OUT'], {
    message: 'status는 IN_STOCK 또는 SOLD_OUT이어야 합니다.',
  })
  status: 'IN_STOCK' | 'SOLD_OUT';

  @IsOptional()
  @IsEnum(['LOW', 'HIGH', 'UNKNOWN'], {
    message: 'quantity는 LOW, HIGH, UNKNOWN 중 하나여야 합니다.',
  })
  quantity?: 'LOW' | 'HIGH' | 'UNKNOWN';

  @IsOptional()
  @IsString()
  @MaxLength(200)
  comment?: string;
}
