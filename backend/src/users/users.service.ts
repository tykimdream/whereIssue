import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        _count: { select: { reports: true, badges: true } },
        streak: true,
      },
    });

    if (!user) throw new NotFoundException('사용자를 찾을 수 없습니다.');

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      nickname: user.nickname,
      profileImage: user.profileImage,
      role: user.role,
      createdAt: user.createdAt,
      reportCount: user._count.reports,
      badgeCount: user._count.badges,
      currentStreak: user.streak?.currentStreak ?? 0,
      longestStreak: user.streak?.longestStreak ?? 0,
    };
  }

  async getMyReports(userId: string, page = 1, limit = 20) {
    const take = Math.min(limit, 50);
    const skip = (page - 1) * take;

    const [items, total] = await Promise.all([
      this.prisma.report.findMany({
        where: { userId },
        take,
        skip,
        orderBy: { createdAt: 'desc' },
        include: {
          product: { select: { name: true, slug: true } },
          store: { select: { name: true, slug: true, address: true } },
        },
      }),
      this.prisma.report.count({ where: { userId } }),
    ]);

    return {
      items,
      total,
      page,
      totalPages: Math.ceil(total / take),
    };
  }

  async updateNickname(userId: string, nickname: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { nickname },
      select: { id: true, nickname: true },
    });
  }
}
