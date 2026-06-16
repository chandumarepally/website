import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Award, Gift, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLookupLoyaltyMember, useRegisterLoyaltyMember } from "@workspace/api-client-react";
import type { LoyaltyMember } from "@workspace/api-client-react";

const lookupSchema = z.object({
  phone: z.string().min(10, "Please enter a valid phone number"),
});

const registerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Valid email required").optional().or(z.literal("")),
  birthday: z.string().optional(),
});

export default function Loyalty() {
  const { toast } = useToast();
  const [member, setMember] = useState<LoyaltyMember | null>(null);
  const [lookupPhone, setLookupPhone] = useState<string>("");
  const registerMutation = useRegisterLoyaltyMember();
  
  // Custom hook usage for lookup since it's dependent on state
  const { data: lookedUpMember, isError: isLookupError, isLoading: isLookupLoading } = useLookupLoyaltyMember(lookupPhone, {
    query: {
      enabled: !!lookupPhone,
      retry: false,
    }
  });

  const lookupForm = useForm<z.infer<typeof lookupSchema>>({
    resolver: zodResolver(lookupSchema),
    defaultValues: { phone: "" },
  });

  const registerForm = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", phone: "", email: "", birthday: "" },
  });

  const onLookup = (values: z.infer<typeof lookupSchema>) => {
    setLookupPhone(values.phone);
  };

  // Sync lookup result
  if (lookedUpMember && member?.id !== lookedUpMember.id) {
    setMember(lookedUpMember);
    toast({ title: "Welcome back!", description: `Found account for ${lookedUpMember.name}` });
  } else if (isLookupError && lookupPhone) {
    toast({ title: "Account not found", description: "Would you like to register?", variant: "destructive" });
    registerForm.setValue("phone", lookupPhone);
    setLookupPhone("");
  }

  const onRegister = (values: z.infer<typeof registerSchema>) => {
    registerMutation.mutate({ data: values }, {
      onSuccess: (newMember) => {
        setMember(newMember);
        toast({ title: "Registered Successfully!", description: "Welcome to Spice Garden Loyalty." });
      },
      onError: () => {
        toast({ title: "Error", description: "Could not register. Phone might already exist.", variant: "destructive" });
      }
    });
  };

  const visitsNeeded = 10 - ((member?.totalVisits || 0) % 10);
  const progressValue = (((member?.totalVisits || 0) % 10) / 10) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Loyalty Rewards | Spice Garden</title>
      </Helmet>
      
      <Navbar />

      <div className="bg-foreground text-background py-16 pt-32 text-center">
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">Spice Garden Rewards</h1>
        <p className="text-gray-300 max-w-2xl mx-auto px-4">
          Join our family. Earn points on every meal, unlock special birthday discounts, and get your 10th meal free!
        </p>
      </div>

      <main className="flex-grow container mx-auto px-4 py-12 max-w-4xl">
        {member ? (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <Card className="border-primary/20 shadow-lg overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-5 text-primary">
                <Award size={200} />
              </div>
              <CardHeader className="bg-primary/5 pb-8">
                <CardTitle className="text-3xl font-serif text-foreground">Welcome, {member.name}</CardTitle>
                <CardDescription className="text-lg">Member since {new Date(member.createdAt).getFullYear()}</CardDescription>
              </CardHeader>
              <CardContent className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="text-5xl font-bold text-primary mb-2">{member.points}</div>
                  <div className="text-muted-foreground uppercase tracking-wider font-bold text-sm">Total Points</div>
                  <div className="mt-8 space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>Progress to Free Meal</span>
                      <span className="text-primary">{10 - visitsNeeded}/10 Visits</span>
                    </div>
                    <Progress value={progressValue} className="h-3 bg-muted" />
                    <p className="text-sm text-muted-foreground mt-2">
                      Only {visitsNeeded} more visit{visitsNeeded > 1 ? 's' : ''} until your next free meal!
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-xl flex items-start gap-4">
                    <Gift className="text-primary mt-1" />
                    <div>
                      <h4 className="font-bold">Birthday Treat</h4>
                      <p className="text-sm text-muted-foreground">Come in on your birthday month for a complimentary dessert.</p>
                    </div>
                  </div>
                  <div className="p-4 bg-muted rounded-xl flex items-start gap-4">
                    <Award className="text-primary mt-1" />
                    <div>
                      <h4 className="font-bold">Exclusive Offers</h4>
                      <p className="text-sm text-muted-foreground">Keep an eye on WhatsApp for festival specials.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="text-center">
              <Button variant="outline" onClick={() => {setMember(null); setLookupPhone("")}}>
                Not you? Log out
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5 text-primary" />
                  Existing Members
                </CardTitle>
                <CardDescription>Check your points and rewards</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...lookupForm}>
                  <form onSubmit={lookupForm.handleSubmit(onLookup)} className="space-y-4">
                    <FormField
                      control={lookupForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl><Input placeholder="10-digit number" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" disabled={isLookupLoading}>
                      {isLookupLoading ? "Checking..." : "Check Status"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Card className="border-primary/20 border-2">
              <CardHeader>
                <CardTitle className="text-primary">Join the Family</CardTitle>
                <CardDescription>Register to start earning points today</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
                    <FormField
                      control={registerForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl><Input placeholder="Your Name" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl><Input placeholder="Your Phone Number" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="birthday"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Birthday (Optional)</FormLabel>
                          <FormControl><Input type="date" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" disabled={registerMutation.isPending}>
                      {registerMutation.isPending ? "Registering..." : "Create Account"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
