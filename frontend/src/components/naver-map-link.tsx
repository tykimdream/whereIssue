import { Navigation, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface NaverMapLinkProps {
  storeName: string;
  address: string;
  variant?: 'button' | 'icon';
}

function getNaverMapUrl(storeName: string, address: string) {
  const query = `${storeName} ${address}`;
  return `https://map.naver.com/v5/search/${encodeURIComponent(query)}`;
}

export function NaverMapLink({ storeName, address, variant = 'button' }: NaverMapLinkProps) {
  const url = getNaverMapUrl(storeName, address);

  if (variant === 'icon') {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center rounded-md p-1 text-primary hover:bg-accent"
            >
              <Navigation className="h-4 w-4" />
            </a>
          </TooltipTrigger>
          <TooltipContent>네이버 지도에서 보기</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <Button variant="outline" size="sm" asChild>
      <a href={url} target="_blank" rel="noopener noreferrer">
        <Navigation className="h-4 w-4" />
        네이버 지도에서 보기
        <ExternalLink className="h-3 w-3" />
      </a>
    </Button>
  );
}
