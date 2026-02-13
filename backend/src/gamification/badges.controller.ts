import { Controller, Get, UseGuards } from '@nestjs/common';
import { GamificationService } from './gamification.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

@Controller('badges')
export class BadgesController {
  constructor(private readonly gamificationService: GamificationService) {}

  @Get()
  getAllBadges() {
    return this.gamificationService.getAllBadges();
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMyBadges(@CurrentUser() user: { id: string }) {
    return this.gamificationService.getUserBadges(user.id);
  }

  @Get('me/stats')
  @UseGuards(JwtAuthGuard)
  getMyStats(@CurrentUser() user: { id: string }) {
    return this.gamificationService.getUserStats(user.id);
  }
}
