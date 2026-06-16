import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useSubmitFeedback } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().optional(),
  email: z.string().email("Valid email required").optional().or(z.literal("")),
  rating: z.number().min(1, "Please select a rating").max(5),
  comment: z.string().min(5, "Please leave a brief comment"),
  suggestions: z.string().optional(),
});

export default function Feedback() {
  const { toast } = useToast();
  const submitFeedback = useSubmitFeedback();
  const [submitted, setSubmitted] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      rating: 0,
      comment: "",
      suggestions: "",
    },
  });

  const rating = form.watch("rating");

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    submitFeedback.mutate({ data: values }, {
      onSuccess: () => {
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to submit feedback. Please try again.", variant: "destructive" });
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Leave Feedback | Spice Garden</title>
      </Helmet>
      
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-24 max-w-3xl">
        <div className="bg-card border border-border/50 rounded-3xl p-8 md:p-12 shadow-sm">
          {submitted ? (
            <div className="text-center py-12 space-y-6">
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 fill-current" />
              </div>
              <h2 className="text-4xl font-serif font-bold text-foreground">Thank You!</h2>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                Your feedback helps us grow and serve you better. We appreciate you taking the time to share your experience with Spice Garden.
              </p>
              <Button onClick={() => window.location.href = '/'} className="mt-8">
                Return to Home
              </Button>
            </div>
          ) : (
            <>
              <div className="text-center mb-10 space-y-3">
                <h1 className="text-4xl font-serif font-bold text-foreground">How was your meal?</h1>
                <p className="text-muted-foreground">We value your honest opinion.</p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  {/* Star Rating */}
                  <div className="flex flex-col items-center justify-center space-y-4 mb-8">
                    <FormLabel className="text-lg font-medium">Rate your experience</FormLabel>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="transition-transform hover:scale-110 focus:outline-none"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => form.setValue("rating", star, { shouldValidate: true })}
                        >
                          <Star 
                            className={`w-12 h-12 ${
                              star <= (hoverRating || rating) 
                                ? "fill-yellow-400 text-yellow-400" 
                                : "text-muted-foreground opacity-30"
                            } transition-colors`}
                          />
                        </button>
                      ))}
                    </div>
                    {form.formState.errors.rating && (
                      <span className="text-sm font-medium text-destructive">
                        {form.formState.errors.rating.message}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl><Input placeholder="Your Name" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone (Optional)</FormLabel>
                          <FormControl><Input placeholder="Phone Number" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Review</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about the food, the service, and the atmosphere..." 
                            className="min-h-[120px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="suggestions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Any suggestions for improvement? (Optional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="What could we do better?" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full h-12 text-lg mt-8" disabled={submitFeedback.isPending}>
                    {submitFeedback.isPending ? "Submitting..." : "Submit Feedback"}
                  </Button>
                </form>
              </Form>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
