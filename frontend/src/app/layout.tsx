import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "WhereIssue",
  description: "요즘 뜨는 상품을 빠르게 발견하고 추적합니다.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  )
}
