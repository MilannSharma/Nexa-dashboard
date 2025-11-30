
'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const recentAppsData = [
  { id: 'vscode', name: 'VS Code' },
  { id: 'youtube', name: 'YouTube' },
  { id: 'word', name: 'Word' },
  { id: 'powerpoint', name: 'PowerPoint' },
  { id: 'github', name: 'GitHub' },
];

export default function RecentApps() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8 font-headline text-white">Recently Opened Apps</h2>
        <div className="flex justify-center items-start gap-8 text-center">
          {recentAppsData.map((app) => {
            const imageData = PlaceHolderImages.find((img) => img.id === app.id);
            return (
              <div key={app.id} className="flex flex-col items-center gap-2 w-20">
                <div className="relative h-16 w-16 rounded-2xl overflow-hidden border-2 border-neutral-700/50 hover:border-primary/50 transition-all duration-300 transform hover:scale-110 cursor-pointer">
                  {imageData && (
                    <div className="relative w-full h-full p-1">
                      <Image
                        src={imageData.imageUrl}
                        alt={app.name}
                        fill
                        className="object-contain"
                        data-ai-hint={imageData.imageHint}
                      />
                    </div>
                  )}
                </div>
                <p className="text-xs font-medium text-neutral-300 truncate w-full">{app.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
