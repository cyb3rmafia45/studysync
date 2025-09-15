import type { Resource } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { BookUp } from 'lucide-react';

interface ResourceListProps {
  resources: Resource[];
}

export function ResourceList({ resources }: ResourceListProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {resources.map((resource) => (
        <Card key={resource.id} className="flex flex-col overflow-hidden">
          <div className="relative w-full h-48">
            <Image
              src={resource.imageUrl}
              alt={resource.title}
              fill
              className="object-cover"
              data-ai-hint={resource.imageHint}
            />
          </div>
          <CardHeader>
            <CardTitle className="font-headline">{resource.title}</CardTitle>
            <CardDescription>{resource.description}</CardDescription>
          </CardHeader>
          <CardFooter className="mt-auto">
            <Button className="w-full">
              <BookUp className="mr-2 h-4 w-4" />
              Book Now
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
