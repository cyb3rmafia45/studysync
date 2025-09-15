import { AppLayout } from '@/components/layout/app-layout';
import { ResourceList } from '@/components/resources/resource-list';
import { resources } from '@/lib/data';
import { Book } from 'lucide-react';

export default function BookResourcePage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground flex items-center gap-3">
            <Book className="h-8 w-8 text-primary" />
            Book a Resource
          </h1>
          <p className="text-muted-foreground mt-2">
            Browse and reserve available textbooks and other library materials.
          </p>
        </header>

        <ResourceList resources={resources} />
      </div>
    </AppLayout>
  );
}
