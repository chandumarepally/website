import { useEffect } from "react";
import { useGetTodaySpecial, useUpdateTodaySpecial } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";

const specialSchema = z.object({
  name: z.string().min(1, "Name required"),
  description: z.string().min(1, "Description required"),
  price: z.coerce.number().min(0),
  originalPrice: z.coerce.number().optional(),
  badgeText: z.string().optional(),
  isActive: z.boolean(),
});

export function AdminSpecialTab() {
  const { data: special, isLoading } = useGetTodaySpecial();
  const updateSpecial = useUpdateTodaySpecial();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof specialSchema>>({
    resolver: zodResolver(specialSchema),
    defaultValues: {
      name: "", description: "", price: 0, originalPrice: 0, badgeText: "", isActive: false
    },
  });

  useEffect(() => {
    if (special) {
      form.reset({
        name: special.name,
        description: special.description,
        price: special.price,
        originalPrice: special.originalPrice || 0,
        badgeText: special.badgeText || "",
        isActive: special.isActive,
      });
    }
  }, [special, form]);

  const onSubmit = (values: z.infer<typeof specialSchema>) => {
    updateSpecial.mutate({ data: values }, {
      onSuccess: () => toast({ title: "Success", description: "Today's special updated" }),
      onError: () => toast({ title: "Error", description: "Failed to update", variant: "destructive" })
    });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl space-y-4">
      <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Today's Special</h2>
      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="isActive" render={({ field }) => (
                <FormItem className="flex items-center gap-3 space-y-0 bg-muted/50 p-4 rounded-lg">
                  <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Active Status</FormLabel>
                    <p className="text-sm text-muted-foreground">Show this special on the home page</p>
                  </div>
                </FormItem>
              )} />
              
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Dish Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="price" render={({ field }) => (
                  <FormItem><FormLabel>Special Price (₹)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="originalPrice" render={({ field }) => (
                  <FormItem><FormLabel>Original Price (Optional)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
              
              <FormField control={form.control} name="badgeText" render={({ field }) => (
                <FormItem><FormLabel>Badge Text (e.g. "Chef's Pick", "Weekend Special")</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              
              <Button type="submit" className="w-full mt-4" disabled={updateSpecial.isPending}>
                {updateSpecial.isPending ? "Saving..." : "Save Special"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
