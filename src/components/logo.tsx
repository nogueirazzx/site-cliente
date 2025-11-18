import { Scale } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link href="#home" className={cn("flex items-center gap-2 text-white", className)}>
      <Scale className="h-8 w-8" />
      <div>
        <p className="font-headline text-xl font-bold tracking-wider leading-none">MOISÉS MOTA</p>
        <p className="text-xs font-light tracking-widest leading-none">ADVOCACIA ESPECIALIZADA</p>
      </div>
    </Link>
  );
}
