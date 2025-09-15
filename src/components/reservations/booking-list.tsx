import { SeatBooking, ResourceBooking } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Pencil, Trash2, Armchair, BookOpen, Calendar, Clock } from 'lucide-react';

interface BookingListProps {
  type: 'seat' | 'resource';
  bookings: (SeatBooking | ResourceBooking)[];
}

export function BookingList({ type, bookings }: BookingListProps) {
  if (bookings.length === 0) {
    return (
      <div className="text-center py-16 border-2 border-dashed rounded-lg">
        <h3 className="text-lg font-semibold text-muted-foreground">No bookings found.</h3>
        <p className="text-sm text-muted-foreground">You have no upcoming {type} reservations.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <Card key={booking.id}>
          {type === 'seat' && 'seatLabel' in booking && (
            <>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Armchair className="h-5 w-5 text-primary" />
                    Seat Reservation: {booking.seatLabel}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{booking.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{booking.startTime} - {booking.endTime}</span>
                </div>
              </CardContent>
            </>
          )}
          {type === 'resource' && 'resourceTitle' in booking && (
            <>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    {booking.resourceTitle}
                </CardTitle>
                <CardDescription>Resource Booking</CardDescription>
              </CardHeader>
               <CardContent className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Pickup: {booking.pickupDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Return: {booking.returnDate}</span>
                </div>
              </CardContent>
            </>
          )}
          <CardFooter className="flex justify-end gap-2">
            <Button variant="outline">
              <Pencil className="mr-2 h-4 w-4" />
              Modify
            </Button>
            <Button variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
