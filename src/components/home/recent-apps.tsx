
'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const recentAppsData = [
  { id: 'recent-app-1', name: 'Project Phoenix' },
  { id: 'recent-app-2', name: 'Quantum Leap' },
  { id: 'recent-app-3', name: 'Orion CRM' },
  { id: 'recent-app-4', name: 'Nebula Dashboard' },
];

export default function RecentApps() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8 font-headline text-white">Recently Opened Apps</h2>
        <TooltipProvider>
            <div className="flex justify-center items-center gap-6">
            {recentAppsData.map((app) => {
                const imageData = PlaceHolderImages.find((img) => img.id === app.id);
                return (
                <Tooltip key={app.id}>
                    <TooltipTrigger asChild>
                    <div className="relative h-16 w-16 rounded-2xl overflow-hidden border-2 border-neutral-700/50 hover:border-primary/50 transition-all duration-300 transform hover:scale-110 cursor-pointer">
                        {imageData && (
                        <Image
                            src={imageData.imageUrl}
                            alt={app.name}
                            fill
                            className="object-cover"
                            data-ai-hint={imageData.imageHint}
                        />
                        )}
                    </div>
                    </TooltipTrigger>
                    <TooltipContent>
                    <p>{app.name}</p>
                    </TooltipContent>
                </Tooltip>
                );
            })}
            </div>
        </TooltipProvider>
      </div>
    </section>
  );
}
