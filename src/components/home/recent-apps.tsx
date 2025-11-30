
'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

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
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">Recently Opened Apps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentAppsData.map((app) => {
            const imageData = PlaceHolderImages.find((img) => img.id === app.id);
            return (
              <Card key={app.id} className="overflow-hidden bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="aspect-video relative">
                    {imageData && (
                      <Image
                        src={imageData.imageUrl}
                        alt={imageData.description}
                        fill
                        className="object-cover"
                        data-ai-hint={imageData.imageHint}
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-card-foreground">{app.name}</h3>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
