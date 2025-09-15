import { AppLayout } from '@/components/layout/app-layout';
import { SeatReservationClient } from '@/components/reservations/seat-reservation-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Armchair } from 'lucide-react';

export default function ReserveSeatPage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground flex items-center gap-3">
            <Armchair className="h-8 w-8 text-primary" />
            Reserve a Seat
          </h1>
          <p className="text-muted-foreground mt-2">
            Select an available seat from the map to make a reservation.
          </p>
        </header>

        <Card>
          <CardContent className="p-4 md:p-6">
            <SeatReservationClient />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
