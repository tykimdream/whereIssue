import type { Metadata } from "next"
import "./globals.css"
import { QueryProvider } from "@/providers/query-provider"
import { AuthProvider } from "@/providers/auth-provider"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { Toaster } from "@/components/ui/sonner"

export const metadata: Metadata = {
  title: "WhereIssue - 요즘 뜨는 상품, 어디서 살 수 있을까?",
  description:
    "두쫀쿠, 탕후루 등 인기 간식의 재고를 실시간으로 확인하고 제보하세요. 내 주변 카페와 매장에서 찾아보세요.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <AuthProvider>
          <QueryProvider>
            <Header />
            <main className="mx-auto min-h-[calc(100dvh-7rem)] max-w-screen-lg px-4 pb-20 pt-4 md:pb-8">
              {children}
            </main>
            <BottomNav />
            <Toaster position="top-center" richColors />
          </QueryProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
