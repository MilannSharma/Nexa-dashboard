import Image from 'next/image';
import ChatInterface from '@/components/chat/chat-interface';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const bgImage = PlaceHolderImages.find((img) => img.id === 'nexa-background');

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {bgImage && (
        <div className="fixed inset-0 -z-10">
          <Image
            src={bgImage.imageUrl}
            alt={bgImage.description}
            fill
            priority
            className="object-cover animate-[slow-spin_60s_linear_infinite]"
            data-ai-hint={bgImage.imageHint}
          />
        </div>
      )}
      <div className="container relative z-10 flex min-h-screen flex-col items-center justify-end pb-[10vh] pt-20 sm:justify-center sm:pb-0 sm:pt-0">
        <ChatInterface />
      </div>
    </div>
  );
}
