import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Minus, Plus, ShoppingBag, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useGetMenuItems, useCreateOrder } from "@workspace/api-client-react";
import { OrderItem } from "@workspace/api-client-react/src/generated/api.schemas";

const formSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  pickupTime: z.string().min(1, "Pickup time is required"),
  specialInstructions: z.string().optional(),
});

export default function Order() {
  const { data: menuItems = [], isLoading } = useGetMenuItems();
  const createOrder = useCreateOrder();
  const { toast } = useToast();
  
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [orderComplete, setOrderComplete] = useState(false);
  const [completedOrderTotal, setCompletedOrderTotal] = useState(0);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: "",
      phone: "",
      pickupTime: "",
      specialInstructions: "",
    },
  });

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  const updateQuantity = (item: any, delta: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.menuItemId === item.id);
      if (existing) {
        const newQuantity = existing.quantity + delta;
        if (newQuantity <= 0) {
          return prev.filter(i => i.menuItemId !== item.id);
        }
        return prev.map(i => i.menuItemId === item.id ? { ...i, quantity: newQuantity } : i);
      }
      if (delta > 0) {
        return [...prev, { menuItemId: item.id, name: item.name, price: item.price, quantity: 1 }];
      }
      return prev;
    });
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (cart.length === 0) {
      toast({ title: "Cart is empty", description: "Please add items to your cart first.", variant: "destructive" });
      return;
    }

    createOrder.mutate({
      data: {
        customerName: values.customerName,
        phone: values.phone,
        pickupTime: values.pickupTime,
        specialInstructions: values.specialInstructions,
        items: cart,
      }
    }, {
      onSuccess: () => {
        setCompletedOrderTotal(cartTotal);
        setOrderComplete(true);
        setCart([]);
        toast({ title: "Order Placed!", description: "Your pickup order has been confirmed." });
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to place order. Please try again.", variant: "destructive" });
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>Order Pickup | Spice Garden</title>
      </Helmet>
      
      <div className="bg-foreground text-background py-8 pb-12 pt-24 text-center">
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">Pre-Order for Pickup</h1>
        <p className="text-gray-300">Skip the line and enjoy authentic flavors at home.</p>
      </div>

      <main className="flex-grow container mx-auto px-4 py-12 max-w-6xl">
        {orderComplete ? (
          <div className="max-w-md mx-auto bg-card border border-border p-8 rounded-2xl text-center space-y-6">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Order Confirmed!</h2>
            <p className="text-muted-foreground">
              Thank you, {form.getValues().customerName}. Your order total is ₹{completedOrderTotal}.<br/>
              It will be ready for pickup at {form.getValues().pickupTime}.
            </p>
            <a 
              href={`https://wa.me/919876543210?text=Hi!%20I%20just%20placed%20a%20pickup%20order%20for%20${form.getValues().customerName}.%20Total:%20₹${completedOrderTotal}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#25D366] text-white py-3 rounded-full font-bold mt-6 hover:bg-[#20bd5a] transition-colors"
            >
              Confirm via WhatsApp
            </a>
            <Button variant="outline" className="w-full" onClick={() => {setOrderComplete(false); form.reset()}}>
              Place Another Order
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Menu Selection */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-serif font-bold border-b pb-4">Select Items</h2>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {menuItems.filter(i => i.isAvailable).map((item) => {
                    const cartItem = cart.find(c => c.menuItemId === item.id);
                    const qty = cartItem ? cartItem.quantity : 0;
                    return (
                      <div key={item.id} className="p-4 rounded-xl border border-border/50 bg-card hover:border-primary/30 transition-colors flex justify-between items-center gap-4">
                        <div>
                          <h4 className="font-bold text-foreground">{item.name}</h4>
                          <span className="text-primary font-medium">₹{item.price}</span>
                        </div>
                        <div className="flex items-center gap-3 bg-muted rounded-full p-1 border">
                          <button 
                            onClick={() => updateQuantity(item, -1)}
                            className="w-8 h-8 rounded-full bg-background flex items-center justify-center shadow-sm hover:bg-destructive hover:text-white transition-colors"
                            disabled={qty === 0}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-medium w-4 text-center">{qty}</span>
                          <button 
                            onClick={() => updateQuantity(item, 1)}
                            className="w-8 h-8 rounded-full bg-background flex items-center justify-center shadow-sm hover:bg-primary hover:text-white transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Cart & Checkout */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border/50 rounded-2xl p-6 sticky top-24 shadow-sm">
                <h2 className="text-xl font-serif font-bold border-b pb-4 mb-4 flex justify-between items-center">
                  Your Order
                  <Badge count={cart.reduce((a,b)=>a+b.quantity,0)} />
                </h2>

                {cart.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground flex flex-col items-center">
                    <ShoppingBag className="w-12 h-12 mb-3 opacity-20" />
                    Your cart is empty
                  </div>
                ) : (
                  <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                    {cart.map((item) => (
                      <div key={item.menuItemId} className="flex justify-between text-sm">
                        <div>
                          <span className="font-bold">{item.quantity}x</span> {item.name}
                        </div>
                        <div className="font-medium">₹{item.price * item.quantity}</div>
                      </div>
                    ))}
                    <div className="border-t pt-4 flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">₹{cartTotal}</span>
                    </div>
                  </div>
                )}

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 border-t pt-4">
                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl><Input placeholder="Your name" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl><Input placeholder="Phone number" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="pickupTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pickup Time</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <Input type="time" className="pl-9" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="specialInstructions"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Special Instructions (Optional)</FormLabel>
                          <FormControl><Textarea placeholder="Any allergies or requests?" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="w-full h-12 text-lg" 
                      disabled={cart.length === 0 || createOrder.isPending}
                    >
                      {createOrder.isPending ? "Processing..." : `Place Order (₹${cartTotal})`}
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

function Badge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span className="bg-primary text-primary-foreground text-xs rounded-full w-6 h-6 flex items-center justify-center">
      {count}
    </span>
  );
}
