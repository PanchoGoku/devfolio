import { ReactNode } from 'react';
import CosmicTheme from '@/components/portfolio/themes/Cosmic';
import MinimalTheme from '@/components/portfolio/themes/Minimal';
import BoldTheme from '@/components/portfolio/themes/Bold';

interface Props {
  theme: string;
  children: ReactNode;
}

export default function PortfolioWrapper({ theme, children }: Props) {
  switch (theme) {
    case 'minimal':
      return <MinimalTheme>{children}</MinimalTheme>;
    case 'bold':
      return <BoldTheme>{children}</BoldTheme>;
    case 'cosmic':
    default:
      return <CosmicTheme>{children}</CosmicTheme>;
  }
}
