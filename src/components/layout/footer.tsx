import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface MenuItem {
  title: string;
  links: {
    text: string;
    url: string;
  }[];
}

const menuItems: MenuItem[] = [
  {
    title: 'Product',
    links: [
      { text: 'Overview', url: '#' },
      { text: 'Features', url: '#' },
      { text: 'Pricing', url: '#' },
      { text: 'Integrations', url: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { text: 'About', url: '#' },
      { text: 'Team', url: '#' },
      { text: 'Careers', url: '#' },
      { text: 'Contact', url: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { text: 'Help Center', url: '#' },
      { text: 'Documentation', url: '#' },
      { text: 'API Status', url: '#' },
    ],
  },
  {
    title: 'Social',
    links: [
      { text: 'Twitter', url: '#' },
      { text: 'Instagram', url: '#' },
      { text: 'LinkedIn', url: '#' },
    ],
  },
];

const bottomLinks = [
  { text: 'Terms and Conditions', url: '#' },
  { text: 'Privacy Policy', url: '#' },
];

export default function Footer() {
  const logo = PlaceHolderImages.find((img) => img.id === 'nexa-logo');
  const copyright = `© ${new Date().getFullYear()} Nexa. All rights reserved.`;

  return (
    <footer className="absolute bottom-0 left-0 right-0 z-20 bg-transparent text-white py-8">
      <div className="container mx-auto">
        <div className="hidden md:grid grid-cols-2 gap-8 lg:grid-cols-5 bg-black/30 backdrop-blur-sm p-8 rounded-lg border border-neutral-800">
          <div className="col-span-2 lg:col-span-1 mb-8 lg:mb-0">
            <Link href="/" className="flex items-center gap-2">
              {logo && (
                <Image
                  src={logo.imageUrl}
                  alt={logo.description}
                  width={32}
                  height={32}
                  className="rounded-md"
                  data-ai-hint={logo.imageHint}
                />
              )}
              <p className="text-xl font-headline font-semibold">Nexa</p>
            </Link>
            <p className="mt-4 text-sm text-neutral-400">Your AI desktop assistant.</p>
          </div>
          {menuItems.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 font-semibold text-neutral-200">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.text}>
                    <Link
                      href={link.url}
                      className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-4 border-t border-neutral-800 pt-8 text-sm font-medium text-neutral-500 md:flex-row">
          <p>{copyright}</p>
          <ul className="flex items-center gap-4">
            {bottomLinks.map((link) => (
              <li key={link.text}>
                <Link
                  href={link.url}
                  className="underline-offset-4 hover:text-neutral-300 hover:underline"
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
