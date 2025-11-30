import Image from 'next/image';
import ChatInterface from '@/components/chat/chat-interface';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const bgImage = PlaceHolderImages.find((img) => img.id === 'nexa-background');

  return (
    <div className="relative h-full w-full overflow-hidden">
      {bgImage && (
        <div className="fixed inset-0 -z-10">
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
  );
}
