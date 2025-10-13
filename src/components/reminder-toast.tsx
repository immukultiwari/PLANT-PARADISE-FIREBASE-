"use client";

import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { quirkyReminders } from "@/lib/placeholder-data";
import { Bell } from "lucide-react";

export function ReminderToast() {
  const { toast } = useToast();

  useEffect(() => {
    const reminder = quirkyReminders[Math.floor(Math.random() * quirkyReminders.length)];
    
    const timeoutId = setTimeout(() => {
      toast({
        title: (
          <div className="flex items-center gap-2">
            <Bell className="size-5 text-primary" />
            <span className="font-headline text-xl">Watering Reminder</span>
          </div>
        ),
        description: `“${reminder}”`,
        duration: 8000,
      });
    }, 1000); // Show toast 1 second after page load

    return () => clearTimeout(timeoutId);

  }, [toast]);

  return null;
}
