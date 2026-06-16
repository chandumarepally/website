import { useState, useEffect } from "react";
import { useGetBusinessHours, useUpdateBusinessHours } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

export function AdminHoursTab() {
  const { data: businessHours, isLoading } = useGetBusinessHours();
  const updateHours = useUpdateBusinessHours();
  const { toast } = useToast();
  
  const [hours, setHours] = useState<Record<string, string>>({
    "Mon-Thu": "11:00 AM - 10:00 PM",
    "Fri-Sat": "11:00 AM - 11:00 PM",
    "Sunday": "12:00 PM - 9:00 PM"
  });

  useEffect(() => {
    if (businessHours?.hours) {
      setHours(businessHours.hours as Record<string, string>);
    }
  }, [businessHours]);

  const handleChange = (key: string, value: string) => {
    setHours(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    updateHours.mutate({ data: { hours } }, {
      onSuccess: () => toast({ title: "Saved", description: "Business hours updated successfully" }),
      onError: () => toast({ title: "Error", description: "Failed to update hours", variant: "destructive" })
    });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl space-y-4">
      <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Business Hours</h2>
      <Card>
        <CardContent className="pt-6 space-y-6">
          {Object.entries(hours).map(([dayGroup, time]) => (
            <div key={dayGroup} className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="sm:w-32 font-medium">{dayGroup}</label>
              <Input 
                value={time} 
                onChange={(e) => handleChange(dayGroup, e.target.value)} 
                className="flex-1"
                placeholder="e.g. 11:00 AM - 10:00 PM or Closed"
              />
            </div>
          ))}
          <Button onClick={handleSave} disabled={updateHours.isPending} className="w-full">
            {updateHours.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
