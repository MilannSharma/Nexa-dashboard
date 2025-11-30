
import Image from 'next/image';
import ChatInterface from '@/components/chat/chat-interface';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import RecentApps from '@/components/home/recent-apps';
import ToolsSection from '@/components/home/tools-section';
import Footer from '@/components/layout/footer';

export default function Home() {
  const bgImage = PlaceHolderImages.find((img) => img.id === 'nexa-background');

  return (
    <div className="flex flex-col flex-1">
      <div className="relative h-screen w-full overflow-hidden flex flex-col bg-black">
        {bgImage && (
          <div className="fixed inset-0 -z-10 h-screen opacity-30">
            <Image
              src={bgImage.imageUrl}
              alt={bgImage.description}
              fill
              priority
              className="object-cover"
              data-ai-hint={bgImage.imageHint}
            />
          </div>
        )}
        <div className="container relative z-10 flex h-full flex-col items-center justify-center">
          <ChatInterface />
        </div>
      </div>
      
      <div className="bg-background text-foreground">
        <RecentApps />
        <ToolsSection />
        <Footer />
      </div>
    </div>
  );
}
