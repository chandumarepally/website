import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "wouter";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { LayoutDashboard, Menu, Star, ShoppingBag, Users, MessageSquare, Megaphone, Clock, LogOut, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdminLogin, useGetAdminStats } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

// Import all tabs
import { AdminOrdersTab } from "@/components/admin/AdminOrdersTab";
import { AdminMenuTab } from "@/components/admin/AdminMenuTab";
import { AdminSpecialTab } from "@/components/admin/AdminSpecialTab";
import { AdminLoyaltyTab } from "@/components/admin/AdminLoyaltyTab";
import { AdminFeedbackTab } from "@/components/admin/AdminFeedbackTab";
import { AdminLeadsTab } from "@/components/admin/AdminLeadsTab";
import { AdminHoursTab } from "@/components/admin/AdminHoursTab";
import { AdminFestivalTab } from "@/components/admin/AdminFestivalTab";

const loginSchema = z.object({
  password: z.string().min(1, "Password is required"),
});

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const loginMutation = useAdminLogin();
  
  // Check auth on mount
  useEffect(() => {
    const token = localStorage.getItem("restaurant_admin_token");
    if (token) setIsAuthenticated(true);
  }, []);

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { password: "" },
  });

  const onLogin = (values: z.infer<typeof loginSchema>) => {
    loginMutation.mutate({ data: { password: values.password } }, {
      onSuccess: (data) => {
        if (data.success) {
          localStorage.setItem("restaurant_admin_token", data.token);
          setIsAuthenticated(true);
          toast({ title: "Welcome back", description: "Successfully logged in to Admin Panel" });
        } else {
          toast({ title: "Access Denied", description: "Invalid password", variant: "destructive" });
        }
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to login. Try 'admin123'.", variant: "destructive" });
      }
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("restaurant_admin_token");
    setIsAuthenticated(false);
    toast({ title: "Logged out", description: "Successfully logged out" });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Helmet><title>Admin Login | Spice Garden</title></Helmet>
        <Card className="w-full max-w-md shadow-xl border-primary/20">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-3xl font-serif text-primary">Spice Garden</CardTitle>
            <p className="text-muted-foreground mt-2">Admin Dashboard Login</p>
          </CardHeader>
          <CardContent className="pt-6">
            <Form {...loginForm}>
              <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                <FormField
                  control={loginForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
                  {loginMutation.isPending ? "Authenticating..." : "Login"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <Helmet><title>Admin Dashboard | Spice Garden</title></Helmet>
      
      {/* Admin Header */}
      <header className="bg-foreground text-background py-4 px-6 sticky top-0 z-50 shadow-md">
        <div className="container mx-auto flex items-center justify-between">
          <h1 className="text-xl font-serif font-bold text-primary">Spice Garden Admin</h1>
          <div className="flex gap-4">
            <Button variant="ghost" className="text-background hover:text-foreground hover:bg-background/90" onClick={() => setLocation('/')}>
              View Site
            </Button>
            <Button variant="outline" className="text-foreground border-border hover:bg-background" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="flex flex-col md:flex-row gap-8">
          <TabsList className="flex md:flex-col h-auto bg-card border border-border p-2 justify-start items-start w-full md:w-64 rounded-xl shadow-sm overflow-x-auto">
            <TabsTrigger value="dashboard" className="w-full justify-start gap-3 text-left py-3"><LayoutDashboard className="w-5 h-5"/> Dashboard</TabsTrigger>
            <TabsTrigger value="orders" className="w-full justify-start gap-3 text-left py-3"><ShoppingBag className="w-5 h-5"/> Orders</TabsTrigger>
            <TabsTrigger value="menu" className="w-full justify-start gap-3 text-left py-3"><Menu className="w-5 h-5"/> Menu</TabsTrigger>
            <TabsTrigger value="special" className="w-full justify-start gap-3 text-left py-3"><Star className="w-5 h-5"/> Today's Special</TabsTrigger>
            <TabsTrigger value="loyalty" className="w-full justify-start gap-3 text-left py-3"><Users className="w-5 h-5"/> Loyalty</TabsTrigger>
            <TabsTrigger value="feedback" className="w-full justify-start gap-3 text-left py-3"><MessageSquare className="w-5 h-5"/> Feedback</TabsTrigger>
            <TabsTrigger value="leads" className="w-full justify-start gap-3 text-left py-3"><Megaphone className="w-5 h-5"/> Leads</TabsTrigger>
            <TabsTrigger value="festival" className="w-full justify-start gap-3 text-left py-3"><PartyPopper className="w-5 h-5"/> Festivals</TabsTrigger>
            <TabsTrigger value="hours" className="w-full justify-start gap-3 text-left py-3"><Clock className="w-5 h-5"/> Hours</TabsTrigger>
          </TabsList>
          
          <div className="flex-1 bg-card border border-border rounded-xl shadow-sm p-6 min-h-[70vh]">
            <TabsContent value="dashboard" className="m-0"><DashboardTab /></TabsContent>
            <TabsContent value="orders" className="m-0"><AdminOrdersTab /></TabsContent>
            <TabsContent value="menu" className="m-0"><AdminMenuTab /></TabsContent>
            <TabsContent value="special" className="m-0"><AdminSpecialTab /></TabsContent>
            <TabsContent value="loyalty" className="m-0"><AdminLoyaltyTab /></TabsContent>
            <TabsContent value="feedback" className="m-0"><AdminFeedbackTab /></TabsContent>
            <TabsContent value="leads" className="m-0"><AdminLeadsTab /></TabsContent>
            <TabsContent value="festival" className="m-0"><AdminFestivalTab /></TabsContent>
            <TabsContent value="hours" className="m-0"><AdminHoursTab /></TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}

function DashboardTab() {
  const { data: stats, isLoading } = useGetAdminStats();

  if (isLoading) return <div>Loading stats...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif font-bold text-foreground">Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Total Orders" value={stats?.totalOrders.toString() || "0"} icon={<ShoppingBag className="w-6 h-6 text-primary" />} />
        <StatCard title="Pending Orders" value={stats?.pendingOrders.toString() || "0"} icon={<Clock className="w-6 h-6 text-orange-500" />} />
        <StatCard title="Avg Rating" value={stats?.averageRating ? stats.averageRating.toFixed(1) : "0.0"} icon={<Star className="w-6 h-6 text-yellow-500" />} />
        <StatCard title="Loyalty Members" value={stats?.totalLoyaltyMembers.toString() || "0"} icon={<Users className="w-6 h-6 text-blue-500" />} />
        <StatCard title="New Leads" value={stats?.totalLeads.toString() || "0"} icon={<Megaphone className="w-6 h-6 text-purple-500" />} />
        <StatCard title="Feedback Received" value={stats?.totalFeedback.toString() || "0"} icon={<MessageSquare className="w-6 h-6 text-green-500" />} />
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl border border-border bg-background shadow-sm flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h4 className="text-2xl font-bold text-foreground">{value}</h4>
      </div>
    </div>
  );
}
