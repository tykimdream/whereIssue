import NextAuth from 'next-auth';
import Kakao from 'next-auth/providers/kakao';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export const { handlers, signIn, signOut, auth } = NextAuth({
  secret: process.env.AUTH_SECRET,
  providers: [
    Kakao({
      clientId: process.env.AUTH_KAKAO_ID!,
      clientSecret: process.env.AUTH_KAKAO_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        // On first sign-in, register/login with backend
        try {
          const res = await fetch(`${API_URL}/auth/social`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              provider: account.provider.toUpperCase(),
              providerId: account.providerAccountId,
              email: token.email,
              name: token.name,
              profileImage: token.picture,
            }),
          });

          if (res.ok) {
            const data = await res.json();
            token.backendToken = data.accessToken;
            token.userId = data.user.id;
            token.nickname = data.user.nickname;
            token.userProfileImage = data.user.profileImage;
          }
        } catch {
          // Backend might not be available during build
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token.backendToken) {
        (session as any).backendToken = token.backendToken;
      }
      if (token.userId) {
        session.user.id = token.userId as string;
      }
      if (token.nickname) {
        (session as any).nickname = token.nickname;
      }
      if (token.userProfileImage) {
        session.user.image = token.userProfileImage as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/',
  },
});
