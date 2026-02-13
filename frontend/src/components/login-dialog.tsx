'use client';

import { signIn } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { LogIn } from 'lucide-react';

interface LoginDialogProps {
  children: React.ReactNode;
}

export function LoginDialog({ children }: LoginDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-center">로그인</DialogTitle>
          <DialogDescription className="text-center">
            소셜 계정으로 간편하게 로그인하세요
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 pt-2">
          <Button
            className="w-full bg-[#FEE500] text-[#191919] hover:bg-[#FDD835]"
            onClick={() => signIn('kakao')}
          >
            <svg
              className="mr-2 h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 3C6.477 3 2 6.463 2 10.691c0 2.724 1.8 5.113 4.508 6.463-.2.723-.721 2.62-.826 3.026-.128.502.184.495.387.36.16-.107 2.545-1.725 3.576-2.428.77.112 1.56.17 2.355.17 5.523 0 10-3.463 10-7.691S17.523 3 12 3z" />
            </svg>
            카카오로 로그인
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            로그인하면 제보 기록과 배지를 관리할 수 있어요
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
