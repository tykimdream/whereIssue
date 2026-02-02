import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { StoreQueryDto, NearbyStoreQueryDto } from './dto/store-query.dto.js';

@Injectable()
export class StoresService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: StoreQueryDto) {
    const where: any = { isActive: true };

    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { address: { contains: query.search, mode: 'insensitive' } },
      ];
    }
    if (query.category) {
      where.category = query.category;
    }

    const [items, total] = await Promise.all([
      this.prisma.store.findMany({
        where,
        skip: query.skip,
        take: query.limit,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: { select: { storeProducts: true } },
        },
      }),
      this.prisma.store.count({ where }),
    ]);

    return {
      items,
      total,
      page: query.page ?? 1,
      limit: query.limit ?? 20,
      totalPages: Math.ceil(total / (query.limit ?? 20)),
    };
  }

  async findNearby(query: NearbyStoreQueryDto) {
    const radiusKm = query.radius ?? 3;
    // ~0.009 degrees per km at Korean latitude (~37°N)
    const delta = radiusKm * 0.009;

    const where: any = {
      isActive: true,
      latitude: { gte: query.lat - delta, lte: query.lat + delta },
      longitude: { gte: query.lng - delta, lte: query.lng + delta },
    };

    const include: any = {
      storeProducts: {
        include: { product: true },
      },
    };

    if (query.productSlug) {
      include.storeProducts.where = {
        product: { slug: query.productSlug },
      };
    }

    const items = await this.prisma.store.findMany({
      where,
      take: query.limit,
      include,
      orderBy: { createdAt: 'desc' },
    });

    return { items };
  }

  async findBySlug(slug: string) {
    const store = await this.prisma.store.findUnique({
      where: { slug },
      include: {
        storeProducts: {
          include: { product: true },
          orderBy: { lastReportedAt: { sort: 'desc', nulls: 'last' } },
        },
      },
    });

    if (!store) {
      throw new NotFoundException('매장을 찾을 수 없습니다.');
    }

    return store;
  }

  async create(dto: CreateStoreDto) {
    return this.prisma.store.create({ data: dto });
  }
}
