
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Image as ImageIcon, FileText, Presentation, LineChart } from 'lucide-react';

const tools = [
  {
    icon: <ImageIcon className="w-8 h-8 text-primary" />,
    title: 'Image Enhancer',
    description: 'Upscale and enhance your images with AI.',
  },
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: 'PDF to Doc Converter',
    description: 'Convert PDF files to editable documents.',
  },
  {
    icon: <Presentation className="w-8 h-8 text-primary" />,
    title: 'PPT Maker',
    description: 'Create stunning presentations in minutes.',
  },
  {
    icon: <LineChart className="w-8 h-8 text-primary" />,
    title: 'Report Maker',
    description: 'Generate detailed reports from your data.',
  },
];

export default function ToolsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold font-headline text-white">Powerful Tools at Your Fingertips</h2>
          <p className="text-muted-foreground mt-2">Everything you need to be more productive.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool) => (
            <Card key={tool.title} className="text-center bg-card/10 backdrop-blur-sm border-border/20 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                  {tool.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg font-semibold mb-2 text-white">{tool.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{tool.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="bg-transparent text-white border-neutral-600 hover:bg-neutral-800 hover:text-white">
            Explore More Tools <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
