import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Ip,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ReportsService } from './reports.service.js';
import { CreateReportDto } from './dto/create-report.dto.js';
import { OptionalAuthGuard } from '../auth/guards/optional-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post()
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @UseGuards(OptionalAuthGuard)
  create(
    @Body() dto: CreateReportDto,
    @Ip() ip: string,
    @CurrentUser() user: { id: string } | null,
  ) {
    return this.reportsService.create(dto, ip, user?.id);
  }

  @Get('recent')
  findRecent(@Query('limit') limit?: number) {
    return this.reportsService.findRecent(limit);
  }

  @Get()
  findByStoreProduct(
    @Query('storeProductId') storeProductId: string,
    @Query('limit') limit?: number,
  ) {
    return this.reportsService.findByStoreProduct(storeProductId, limit);
  }
}
