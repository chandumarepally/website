import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCreateLead } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Valid phone number required"),
});

export function LeadPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const createLead = useCreateLead();
  const { toast } = useToast();

  useEffect(() => {
    // Check if already shown in this session
    if (sessionStorage.getItem("leadPopupShown")) {
      return;
    }

    // Show after 15 seconds
    const timer = setTimeout(() => {
      if (!hasShown) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem("leadPopupShown", "true");
      }
    }, 15000);

    // Show on exit intent
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem("leadPopupShown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasShown]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    createLead.mutate({
      data: {
        name: values.name,
        phone: values.phone,
        whatsapp: values.phone, // Assuming phone is whatsapp
        offerShown: "10% off first order",
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Offer Unlocked!",
          description: "We've sent your 10% off coupon to your WhatsApp.",
        });
        setIsOpen(false);
      },
      onError: () => {
        toast({
          title: "Something went wrong",
          description: "Please try again later.",
          variant: "destructive",
        });
      }
    });
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-background w-full max-w-md rounded-2xl shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 text-muted-foreground hover:text-foreground z-10"
        >
          <X className="h-5 w-5" />
        </button>
        
        <div className="bg-primary/10 p-8 text-center border-b border-primary/20">
          <h2 className="text-3xl font-serif font-bold text-primary mb-2">Wait! Don't leave empty handed</h2>
          <p className="text-lg font-medium text-foreground">Get 10% off your first order</p>
        </div>
        
        <div className="p-8">
          <p className="text-muted-foreground text-center mb-6">
            Enter your details below and we'll WhatsApp you a coupon code instantly.
          </p>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="Your Name" {...field} className="bg-muted" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="WhatsApp Number" {...field} className="bg-muted" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full h-12 text-lg mt-2" disabled={createLead.isPending}>
                {createLead.isPending ? "Sending..." : "Send My 10% Coupon"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
