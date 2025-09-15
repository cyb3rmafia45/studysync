"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getSmartSeatSuggestion } from "@/app/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2, ArrowRight, Search, Armchair } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "../ui/label";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Finding...
        </>
      ) : (
        <>
          Find My Seat
          <Search className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function SmartSeatFinder() {
  const initialState = { message: "", errors: {}, data: undefined };
  const [state, dispatch] = useFormState(getSmartSeatSuggestion, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message === "Success" && state.data) {
       toast({
        title: "We found a seat for you!",
        description: `Seat ${state.data.seatNumber} is recommended.`,
      });
    } else if (state.message && state.message !== "Success" && !state.errors) {
        toast({
            variant: "destructive",
            title: "Error",
            description: state.message,
        });
    }
  }, [state, toast]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            Smart Seat Finder
        </CardTitle>
        <CardDescription>
          Let our AI find the perfect seat for you based on your preferences.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={dispatch} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="preferences">Your Preferences</Label>
            <Textarea
              id="preferences"
              name="preferences"
              placeholder="e.g., 'a quiet spot near a window with a power outlet'"
              aria-describedby="preferences-error"
            />
            {state.errors?.preferences && (
                <p id="preferences-error" className="text-sm font-medium text-destructive">
                    {state.errors.preferences.join(", ")}
                </p>
            )}
          </div>
          <SubmitButton />
        </form>
        
        {state.data && (
           <div className="mt-6 p-4 bg-accent/50 rounded-lg border border-primary/20">
             <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <Armchair className="h-5 w-5 text-primary"/>
                Recommended Seat: 
                <span className="font-bold text-primary text-lg">{state.data.seatNumber}</span>
             </h3>
             <p className="text-sm text-foreground/80">{state.data.reasoning}</p>
           </div>
        )}
      </CardContent>
    </Card>
  );
}
