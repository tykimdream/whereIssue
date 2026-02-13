import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { createHash } from 'crypto';
import { PrismaService } from '../prisma/prisma.service.js';
import { GamificationService } from '../gamification/gamification.service.js';
import { CreateReportDto } from './dto/create-report.dto.js';
import { StockStatus, QuantityLevel } from '../../generated/prisma/enums.js';

@Injectable()
export class ReportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly gamificationService: GamificationService,
  ) {}

  async create(dto: CreateReportDto, ip?: string, userId?: string) {
    // Validate store and product exist
    const [store, product] = await Promise.all([
      this.prisma.store.findUnique({ where: { id: dto.storeId } }),
      this.prisma.product.findUnique({ where: { id: dto.productId } }),
    ]);

    if (!store) {
      throw new NotFoundException('매장을 찾을 수 없습니다.');
    }
    if (!product) {
      throw new NotFoundException('상품을 찾을 수 없습니다.');
    }

    // Find or create StoreProduct
    let storeProduct = await this.prisma.storeProduct.findUnique({
      where: {
        storeId_productId: {
          storeId: dto.storeId,
          productId: dto.productId,
        },
      },
    });

    if (!storeProduct) {
      storeProduct = await this.prisma.storeProduct.create({
        data: {
          storeId: dto.storeId,
          productId: dto.productId,
          status: StockStatus.UNKNOWN,
        },
      });
    }

    // Hash IP for privacy
    const hashedIp = ip
      ? createHash('sha256').update(ip).digest('hex').slice(0, 16)
      : null;

    // Check rate limit: max 5 reports from same IP for same store-product per hour
    if (hashedIp) {
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
      const recentCount = await this.prisma.report.count({
        where: {
          storeProductId: storeProduct.id,
          reporterIp: hashedIp,
          createdAt: { gte: oneHourAgo },
        },
      });

      if (recentCount >= 5) {
        throw new BadRequestException(
          '같은 매장/상품에 대해 1시간에 5번까지만 제보할 수 있습니다.',
        );
      }
    }

    const status = dto.status as StockStatus;
    const quantity = (dto.quantity as QuantityLevel) ?? QuantityLevel.UNKNOWN;

    // Create report and update StoreProduct status atomically
    const [report] = await this.prisma.$transaction([
      this.prisma.report.create({
        data: {
          storeProductId: storeProduct.id,
          productId: dto.productId,
          storeId: dto.storeId,
          status,
          quantity,
          comment: dto.comment,
          reporterIp: hashedIp,
          userId: userId ?? null,
        },
        include: {
          product: { select: { name: true, slug: true } },
          store: { select: { name: true, slug: true } },
        },
      }),
      this.prisma.storeProduct.update({
        where: { id: storeProduct.id },
        data: {
          status,
          lastReportedAt: new Date(),
        },
      }),
    ]);

    // Process gamification for authenticated users
    let newBadges: Array<{ id: string; code: string; name: string; description: string; category: string }> = [];
    if (userId) {
      newBadges = await this.gamificationService.processReport(userId);
    }

    return { ...report, newBadges };
  }

  async findRecent(limit: number = 20) {
    return this.prisma.report.findMany({
      take: Math.min(limit, 50),
      orderBy: { createdAt: 'desc' },
      include: {
        product: { select: { name: true, slug: true, imageUrl: true } },
        store: { select: { name: true, slug: true, address: true } },
      },
    });
  }

  async findByStoreProduct(storeProductId: string, limit: number = 10) {
    return this.prisma.report.findMany({
      where: { storeProductId },
      take: Math.min(limit, 50),
      orderBy: { createdAt: 'desc' },
    });
  }
}
