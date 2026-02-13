import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Package } from 'lucide-react';
import { NaverMapLink } from '@/components/naver-map-link';

interface StoreCardProps {
  name: string;
  slug: string;
  address: string;
  category: string | null;
  productCount?: number;
  latitude?: number;
  longitude?: number;
}

export function StoreCard({
  name,
  slug,
  address,
  category,
  productCount,
  latitude,
  longitude,
}: StoreCardProps) {
  return (
    <Link href={`/stores/${slug}`}>
      <Card className="h-full cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base leading-snug">{name}</CardTitle>
            {category && (
              <Badge variant="outline" className="shrink-0 text-xs">
                {category}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-1">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{address}</span>
            {latitude && longitude && (
              <NaverMapLink storeName={name} address={address} variant="icon" />
            )}
          </div>
          {productCount !== undefined && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Package className="h-3.5 w-3.5" />
              <span>{productCount}개 상품</span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
