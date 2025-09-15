'use client';

import { Seat } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface SeatMapProps {
  seats: Seat[];
  selectedSeat: Seat | null;
  onSeatSelect: (seat: Seat) => void;
}

export function SeatMap({ seats, selectedSeat, onSeatSelect }: SeatMapProps) {
  return (
    <TooltipProvider>
      <div className="p-4 border rounded-lg bg-muted/20">
        <div className="bg-background p-2 rounded-md mb-4 text-center text-sm font-medium text-foreground">
          Second Floor - Quiet Zone
        </div>
        <div className="grid grid-cols-8 gap-2 md:gap-3">
          {seats.map((seat) => (
            <Tooltip key={seat.id} delayDuration={100}>
              <TooltipTrigger asChild>
                <Button
                  variant={
                    selectedSeat?.id === seat.id
                      ? 'default'
                      : seat.isAvailable
                      ? 'outline'
                      : 'secondary'
                  }
                  size="icon"
                  className={cn(
                    'h-10 w-10 text-xs font-bold transition-all duration-200',
                    seat.isAvailable && 'hover:bg-primary/10 hover:border-primary',
                    !seat.isAvailable && 'cursor-not-allowed opacity-50',
                    selectedSeat?.id === seat.id && 'ring-2 ring-primary ring-offset-2'
                  )}
                  onClick={() => seat.isAvailable && onSeatSelect(seat)}
                  disabled={!seat.isAvailable}
                  aria-label={`Seat ${seat.label}`}
                >
                  {seat.label}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Seat {seat.label}</p>
                <p className="text-xs text-muted-foreground">
                  {seat.isAvailable ? 'Available' : 'Occupied'}
                </p>
                {seat.features.length > 0 && (
                   <p className="text-xs text-muted-foreground capitalize">{seat.features.join(', ')}</p>
                )}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
}
