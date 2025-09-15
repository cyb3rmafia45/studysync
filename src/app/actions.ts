"use server";

import { findSmartSeat, SmartSeatFinderInput } from "@/ai/flows/smart-seat-finder";
import { z } from "zod";

const schema = z.object({
  preferences: z.string().min(3, "Please describe your preferences in more detail."),
});

type SeatSuggestionState = {
  data?: {
    seatNumber: string;
    reasoning: string;
  };
  message: string;
  errors?: {
    preferences?: string[];
  };
};

export async function getSmartSeatSuggestion(
  prevState: SeatSuggestionState,
  formData: FormData
): Promise<SeatSuggestionState> {
  const validatedFields = schema.safeParse({
    preferences: formData.get("preferences"),
  });

  if (!validatedFields.success) {
    return {
      message: "Invalid submission.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const realTimeConditions =
      "The second floor is quiet with about 40% occupancy, but most window seats are taken. The third floor has more availability near power outlets and is about 90% full. The main hall is busy.";

    const input: SmartSeatFinderInput = {
      preferences: validatedFields.data.preferences,
      realTimeConditions,
    };

    const result = await findSmartSeat(input);

    return {
      data: result,
      message: "Success",
    };
  } catch (error) {
    console.error(error);
    return {
      message: "An AI error occurred. Please try again.",
    };
  }
}
