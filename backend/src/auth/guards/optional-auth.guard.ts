import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalAuthGuard extends AuthGuard('jwt') {
  handleRequest<TUser = any>(_err: any, user: any): TUser {
    // Don't throw on missing/invalid token — just return null
    return user || null;
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      await (super.canActivate(context) as Promise<boolean>);
    } catch {
      // Ignore auth errors for optional guard
    }
    return true;
  }
}
