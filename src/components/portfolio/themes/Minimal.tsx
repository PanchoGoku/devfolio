import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export default function MinimalTheme({ children }: Props) {
  return (
    <div className="relative min-h-screen bg-white">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gray-900 via-gray-600 to-gray-900" />
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {children}
      </div>
    </div>
  );
}
