import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { SocialLoginDto } from './dto/social-login.dto.js';
import { AuthProvider } from '../../generated/prisma/enums.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async socialLogin(dto: SocialLoginDto) {
    const provider = dto.provider as AuthProvider;

    // Upsert user by provider + providerId
    const user = await this.prisma.user.upsert({
      where: {
        provider_providerId: {
          provider,
          providerId: dto.providerId,
        },
      },
      update: {
        name: dto.name,
        profileImage: dto.profileImage,
        email: dto.email,
      },
      create: {
        provider,
        providerId: dto.providerId,
        email: dto.email,
        name: dto.name,
        nickname: dto.name,
        profileImage: dto.profileImage,
      },
    });

    const accessToken = this.jwtService.sign({
      sub: user.id,
      role: user.role,
    });

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        nickname: user.nickname,
        profileImage: user.profileImage,
        role: user.role,
      },
    };
  }

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        _count: { select: { reports: true } },
      },
    });

    if (!user) return null;

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      nickname: user.nickname,
      profileImage: user.profileImage,
      role: user.role,
      createdAt: user.createdAt,
      reportCount: user._count.reports,
    };
  }
}
