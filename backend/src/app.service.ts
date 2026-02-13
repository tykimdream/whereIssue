import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  getHello(): string {
    return 'WhereIssue API';
  }

  async health({ checkDb }: { checkDb: boolean }) {
    if (checkDb) {
      await this.prisma.$queryRaw`SELECT 1`;
    }

    return { ok: true };
  }
}
