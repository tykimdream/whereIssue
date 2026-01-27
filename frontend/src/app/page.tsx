import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-8 text-foreground">
      <div className="w-full max-w-md space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">WhereIssue</h1>
        <p className="text-sm text-muted-foreground">
          요즘 “갑자기 뜨는” 상품을 빠르게 발견하고 추적합니다.
        </p>
        <div className="flex gap-2">
          <Button>시작하기</Button>
          <Button variant="outline">대시보드</Button>
        </div>
      </div>
    </main>
  );
}
