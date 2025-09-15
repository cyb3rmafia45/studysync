import { AppLayout } from '@/components/layout/app-layout';
import { OccupancyStats } from '@/components/dashboard/occupancy-stats';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { SmartSeatFinder } from '@/components/dashboard/smart-seat-finder';
import { Suspense } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
            Welcome to StudySync
          </h1>
          <p className="text-muted-foreground mt-2">
            Your all-in-one solution for a seamless library experience.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Suspense fallback={<Skeleton className="h-48" />}>
            <OccupancyStats />
          </Suspense>

          <div className="lg:col-span-2">
            <Suspense fallback={<Skeleton className="h-48" />}>
              <SmartSeatFinder />
            </Suspense>
          </div>
        </div>

        <QuickActions />
      </div>
    </AppLayout>
  );
}
