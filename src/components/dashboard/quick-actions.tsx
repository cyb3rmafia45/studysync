import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Armchair, Book, ArrowRight } from 'lucide-react';

export function QuickActions() {
  return (
    <div>
      <h2 className="text-2xl font-headline font-bold text-foreground mb-4">
        What would you like to do?
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="hover:border-primary/50 transition-colors">
          <CardHeader>
            <div className="flex items-center gap-4">
                <Armchair className="h-10 w-10 text-primary" />
                <div>
                    <CardTitle className="font-headline text-xl">Reserve a Seat</CardTitle>
                    <CardDescription>Find and book your perfect study spot.</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full sm:w-auto">
              <Link href="/reserve-seat">
                Go to Seat Reservation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:border-primary/50 transition-colors">
          <CardHeader>
             <div className="flex items-center gap-4">
                <Book className="h-10 w-10 text-primary" />
                <div>
                    <CardTitle className="font-headline text-xl">Book a Resource</CardTitle>
                    <CardDescription>Reserve textbooks and other materials.</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full sm:w-auto">
              <Link href="/book-resource">
                Go to Resource Booking
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
