import { AppLayout } from '@/components/layout/app-layout';
import { BookingList } from '@/components/reservations/booking-list';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { resourceBookings, seatBookings } from '@/lib/data';
import { CalendarCheck } from 'lucide-react';

export default function MyBookingsPage() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground flex items-center gap-3">
            <CalendarCheck className="h-8 w-8 text-primary" />
            My Bookings
          </h1>
          <p className="text-muted-foreground mt-2">
            View, modify, or cancel your upcoming reservations.
          </p>
        </header>

        <Tabs defaultValue="seats" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:w-auto md:inline-flex">
            <TabsTrigger value="seats">Seat Reservations</TabsTrigger>
            <TabsTrigger value="resources">Resource Bookings</TabsTrigger>
          </TabsList>
          <TabsContent value="seats">
            <BookingList type="seat" bookings={seatBookings} />
          </TabsContent>
          <TabsContent value="resources">
            <BookingList type="resource" bookings={resourceBookings} />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
