import { Module } from '@nestjs/common';
import { BadgesController } from './badges.controller.js';
import { GamificationService } from './gamification.service.js';

@Module({
  controllers: [BadgesController],
  providers: [GamificationService],
  exports: [GamificationService],
})
export class GamificationModule {}
