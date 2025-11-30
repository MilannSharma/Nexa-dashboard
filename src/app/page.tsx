
import Image from 'next/image';
import ChatInterface from '@/components/chat/chat-interface';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import RecentApps from '@/components/home/recent-apps';
import ToolsSection from '@/components/home/tools-section';
import Footer from '@/components/layout/footer';
import QuickActions from '@/components/home/quick-actions';

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <div
        className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: "url('https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/ruixen_moon_2.png')",
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="container relative z-10 flex-grow flex flex-col items-center justify-center">
          <div className="flex flex-col items-center justify-center w-full">
            <ChatInterface />
            <div className="pt-8">
              <QuickActions />
            </div>
          </div>
        </div>
      </div>
      <div
        className="relative w-full bg-cover bg-center"
        style={{
          backgroundImage: "url('https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/ruixen_moon_2.png')",
          backgroundAttachment: 'fixed',
          backgroundPosition: 'bottom',
        }}
      >
        <div className="bg-transparent text-foreground pt-12">
          <RecentApps />
          <ToolsSection />
          <Footer />
        </div>
      </div>
    </div>
  );
}
