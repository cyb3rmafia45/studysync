import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { librarySections } from "@/lib/data";
import { Users } from 'lucide-react';

export function OccupancyStats() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          Real-Time Occupancy
        </CardTitle>
        <CardDescription>Current crowd levels in the library.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {librarySections.map((section) => (
            <div key={section.name} className="space-y-1">
              <div className="flex justify-between items-baseline">
                <p className="text-sm font-medium text-foreground">
                  {section.name}
                </p>
                <p className="text-sm font-semibold text-muted-foreground">
                    {section.availableSeats} / {section.totalSeats} seats free
                </p>
              </div>
              <Progress value={section.occupancy} aria-label={`${section.occupancy}% full`} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
