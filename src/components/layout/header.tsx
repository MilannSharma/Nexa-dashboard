
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#', label: 'Products' },
  { href: '#', label: 'Tool' },
  { href: '#', label: 'Features' },
  { href: '#', label: 'About Nexa' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logo = PlaceHolderImages.find((img) => img.id === 'nexa-logo');

  return (
    <header className="fixed top-0 left-0 right-0 z-20 bg-transparent text-white border-b border-white/20">
      <div className="container mx-auto flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          {logo && (
            <Image
              src={logo.imageUrl}
              alt={logo.description}
              width={40}
              height={40}
              className="rounded-md"
              data-ai-hint={logo.imageHint}
            />
          )}
          <span className="text-xl font-bold font-headline">Nexa</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="outline" className="border-neutral-700 bg-black/50 text-neutral-300 hover:text-white hover:bg-neutral-700">
            Sign In
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-neutral-800">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-neutral-900/95 text-white border-l border-neutral-700 w-full max-w-xs">
              <div className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                   <Link href="/" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
                    {logo && (
                        <Image
                        src={logo.imageUrl}
                        alt={logo.description}
                        width={32}
                        height={32}
                        className="rounded-md"
                        />
                    )}
                    <span className="text-lg font-bold font-headline">Nexa</span>
                   </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsMenuОpen(false)} className="hover:bg-neutral-800">
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>

                <nav className="mt-12 flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-lg font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto">
                    <Button variant="outline" className="w-full border-neutral-700 bg-black/50 text-neutral-300 hover:text-white hover:bg-neutral-700">
                        Sign In
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
