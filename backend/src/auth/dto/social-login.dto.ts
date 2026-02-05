import { IsString, IsEnum, IsOptional } from 'class-validator';

export class SocialLoginDto {
  @IsEnum(['KAKAO', 'GOOGLE', 'NAVER'], {
    message: 'provider는 KAKAO, GOOGLE, NAVER 중 하나여야 합니다.',
  })
  provider: 'KAKAO' | 'GOOGLE' | 'NAVER';

  @IsString()
  providerId: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  profileImage?: string;
}
