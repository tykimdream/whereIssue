import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin } from 'lucide-react';

interface ProductCardProps {
  name: string;
  slug: string;
  category: string | null;
  imageUrl: string | null;
  isTrending: boolean;
  storeCount?: number;
}

export function ProductCard({
  name,
  slug,
  category,
  isTrending,
  storeCount,
}: ProductCardProps) {
  return (
    <Link href={`/products/${slug}`}>
      <Card className="h-full cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base leading-snug">{name}</CardTitle>
            {isTrending && (
              <Badge variant="secondary" className="shrink-0 text-xs">
                HOT
              </Badge>
            )}
          </div>
          {category && (
            <span className="text-xs text-muted-foreground">{category}</span>
          )}
        </CardHeader>
        <CardContent>
          {storeCount !== undefined && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              <span>{storeCount}개 매장에서 판매</span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
