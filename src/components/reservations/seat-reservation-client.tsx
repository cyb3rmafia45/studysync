'use client';

import { useState, useMemo } from 'react';
import { SeatMap } from '@/components/reservations/seat-map';
import { seats as allSeats } from '@/lib/data';
import type { Seat } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Clock, Power, Wind, Check, X } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '../ui/separator';

export function SeatReservationClient() {
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [startTime, setStartTime] = useState<string>('10:00');
  const [endTime, setEndTime] = useState<string>('12:00');
  
  const [filters, setFilters] = useState({
    power: false,
    window: false,
    quiet: false,
  });

  const { toast } = useToast();

  const handleSeatSelect = (seat: Seat) => {
    setSelectedSeat(seat);
  };
  
  const handleFilterChange = (filter: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [filter]: !prev[filter] }));
  };

  const filteredSeats = useMemo(() => {
    return allSeats.filter(seat => {
      if (filters.power && !seat.features.includes('power')) return false;
      if (filters.window && !seat.features.includes('window')) return false;
      if (filters.quiet && !seat.features.includes('quiet')) return false;
      return true;
    });
  }, [filters]);

  const handleBooking = () => {
    if (!selectedSeat || !date) {
      toast({
        variant: 'destructive',
        title: 'Booking Error',
        description: 'Please select a seat and a date.',
      });
      return;
    }
    toast({
      title: 'Booking Confirmed!',
      description: `Seat ${selectedSeat.label} is reserved for you on ${format(
        date,
        'PPP'
      )} from ${startTime} to ${endTime}.`,
    });
    setSelectedSeat(null);
  };

  const timeSlots = Array.from({ length: 10 }, (_, i) => `${9 + i}:00`);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <Card>
            <CardHeader>
                <CardTitle>Filter Seats</CardTitle>
                <CardDescription>Find a seat with your desired features.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                    <Switch id="power-filter" checked={filters.power} onCheckedChange={() => handleFilterChange('power')} />
                    <Label htmlFor="power-filter" className="flex items-center gap-1"><Power className="h-4 w-4" /> Power</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Switch id="window-filter" checked={filters.window} onCheckedChange={() => handleFilterChange('window')} />
                    <Label htmlFor="window-filter" className="flex items-center gap-1"><Wind className="h-4 w-4" /> Window</Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <Switch id="quiet-filter" checked={filters.quiet} onCheckedChange={() => handleFilterChange('quiet')} />
                    <Label htmlFor="quiet-filter" className="flex items-center gap-1">Quiet Zone</Label>
                </div>
            </CardContent>
        </Card>
        <SeatMap seats={filteredSeats} selectedSeat={selectedSeat} onSeatSelect={handleSeatSelect} />
      </div>

      <div className="lg:col-span-1">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle className="font-headline">Confirm Your Booking</CardTitle>
            <CardDescription>Select your desired date and time for the chosen seat.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedSeat ? (
              <div className="p-3 bg-accent/50 rounded-lg text-center font-semibold">
                Seat Selected: <span className="text-primary text-lg">{selectedSeat.label}</span>
              </div>
            ) : (
              <div className="p-3 bg-muted/80 rounded-lg text-center text-sm text-muted-foreground">
                Please select a seat from the map.
              </div>
            )}
            
            <Separator />

            <div className="space-y-2">
              <Label htmlFor="date-picker">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, 'PPP') : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start-time">Start Time</Label>
                <Select value={startTime} onValueChange={setStartTime}>
                  <SelectTrigger id="start-time">
                    <Clock className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map(time => <SelectItem key={time} value={time}>{time}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="end-time">End Time</Label>
                <Select value={endTime} onValueChange={setEndTime}>
                  <SelectTrigger id="end-time">
                    <Clock className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                     {timeSlots.map(time => <SelectItem key={time} value={time} disabled={time <= startTime}>{time}</SelectItem>)}
                     <SelectItem value="19:00">19:00</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button className="w-full" disabled={!selectedSeat} onClick={handleBooking}>
              <Check className="mr-2 h-4 w-4" />
              Confirm Reservation
            </Button>
            {selectedSeat && (
                <Button variant="ghost" className="w-full" onClick={() => setSelectedSeat(null)}>
                    <X className="mr-2 h-4 w-4" />
                    Cancel Selection
                </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
