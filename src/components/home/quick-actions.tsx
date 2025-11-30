'use client';

import { Button } from '@/components/ui/button';
import { Code, ImageIcon, Palette } from 'lucide-react';

const actions = [
  {
    icon: <Code className="w-5 h-5" />,
    label: 'Generate Code',
  },
  {
    icon: <ImageIcon className="w-5 h-5" />,
    label: 'Generate Image',
  },
  {
    icon: <Palette className="w-5 h-5" />,
    label: 'Design UI',
  },
];

export default function QuickActions() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          {actions.map((action) => (
            <Button
              key={action.label}
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-card/10 backdrop-blur-sm border-border/20 text-white hover:bg-neutral-800 hover:text-white hover:border-primary/50 transition-all duration-300 text-base font-medium"
            >
              {action.icon}
              {action.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
