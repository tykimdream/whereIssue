import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

interface BadgeInfo {
  id: string;
  code: string;
  name: string;
  description: string;
  category: string;
}

@Injectable()
export class GamificationService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Called after each authenticated report is created.
   * Returns array of newly earned badges (if any).
   */
  async processReport(userId: string): Promise<BadgeInfo[]> {
    const newBadges: BadgeInfo[] = [];

    // 1. Count total reports
    const totalReports = await this.prisma.report.count({ where: { userId } });

    // 2. Check milestone + general badges
    const milestoneBadges = await this.checkThresholdBadges(
      userId,
      totalReports,
      ['GENERAL', 'MILESTONE'],
    );
    newBadges.push(...milestoneBadges);

    // 3. Update streak
    const streakBadges = await this.updateStreak(userId);
    newBadges.push(...streakBadges);

    // 4. Check multi-store badge
    const multiStoreBadges = await this.checkMultiStoreBadge(userId);
    newBadges.push(...multiStoreBadges);

    return newBadges;
  }

  private async checkThresholdBadges(
    userId: string,
    count: number,
    categories: string[],
  ): Promise<BadgeInfo[]> {
    const eligibleBadges = await this.prisma.badge.findMany({
      where: {
        category: { in: categories },
        threshold: { lte: count },
        NOT: { userBadges: { some: { userId } } },
      },
    });

    if (eligibleBadges.length > 0) {
      await this.prisma.userBadge.createMany({
        data: eligibleBadges.map((b) => ({ userId, badgeId: b.id })),
      });
    }

    return eligibleBadges;
  }

  private async updateStreak(userId: string): Promise<BadgeInfo[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let streak = await this.prisma.userStreak.findUnique({
      where: { userId },
    });

    if (!streak) {
      streak = await this.prisma.userStreak.create({
        data: {
          userId,
          currentStreak: 1,
          longestStreak: 1,
          lastReportDate: today,
        },
      });
    } else {
      const lastDate = streak.lastReportDate
        ? new Date(streak.lastReportDate)
        : null;
      lastDate?.setHours(0, 0, 0, 0);

      const diffDays = lastDate
        ? Math.floor(
            (today.getTime() - lastDate.getTime()) / 86400000,
          )
        : 999;

      if (diffDays === 0) {
        // Already reported today, no streak change
        return [];
      } else if (diffDays === 1) {
        // Consecutive day
        const newStreak = streak.currentStreak + 1;
        await this.prisma.userStreak.update({
          where: { userId },
          data: {
            currentStreak: newStreak,
            longestStreak: Math.max(streak.longestStreak, newStreak),
            lastReportDate: today,
          },
        });
        streak.currentStreak = newStreak;
      } else {
        // Streak broken, reset to 1
        await this.prisma.userStreak.update({
          where: { userId },
          data: { currentStreak: 1, lastReportDate: today },
        });
        streak.currentStreak = 1;
      }
    }

    // Check streak badges
    return this.checkThresholdBadges(userId, streak.currentStreak, [
      'STREAK',
    ]);
  }

  private async checkMultiStoreBadge(userId: string): Promise<BadgeInfo[]> {
    const distinctStores = await this.prisma.report.groupBy({
      by: ['storeId'],
      where: { userId },
    });

    const eligibleBadges = await this.prisma.badge.findMany({
      where: {
        category: 'SPECIAL',
        threshold: { lte: distinctStores.length },
        NOT: { userBadges: { some: { userId } } },
      },
    });

    if (eligibleBadges.length > 0) {
      await this.prisma.userBadge.createMany({
        data: eligibleBadges.map((b) => ({ userId, badgeId: b.id })),
      });
    }

    return eligibleBadges;
  }

  async getUserBadges(userId: string) {
    return this.prisma.userBadge.findMany({
      where: { userId },
      include: { badge: true },
      orderBy: { earnedAt: 'desc' },
    });
  }

  async getUserStats(userId: string) {
    const [totalReports, badges, streak] = await Promise.all([
      this.prisma.report.count({ where: { userId } }),
      this.getUserBadges(userId),
      this.prisma.userStreak.findUnique({ where: { userId } }),
    ]);

    return {
      totalReports,
      badges: badges.map((ub) => ({
        ...ub.badge,
        earnedAt: ub.earnedAt,
      })),
      currentStreak: streak?.currentStreak ?? 0,
      longestStreak: streak?.longestStreak ?? 0,
    };
  }

  async getAllBadges() {
    return this.prisma.badge.findMany({
      orderBy: [{ category: 'asc' }, { threshold: 'asc' }],
    });
  }
}
