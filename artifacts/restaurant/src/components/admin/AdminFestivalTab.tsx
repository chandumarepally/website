import { useState } from "react";
import { useGetFestivalTemplates, useCreateFestivalTemplate, useUpdateFestivalTemplate, useDeleteFestivalTemplate, useGetLeads } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Edit2, Plus, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const FESTIVALS = [
  "Diwali", "Holi", "Eid", "Christmas", "New Year", "Independence Day", "Anniversary", "General"
];

const templateSchema = z.object({
  festival: z.string().min(1, "Festival required"),
  message: z.string().min(1, "Message required"),
  emoji: z.string().optional(),
  isActive: z.boolean().optional(),
});

export function AdminFestivalTab() {
  const { data: templates = [], isLoading } = useGetFestivalTemplates();
  const { data: leads = [] } = useGetLeads();
  
  const createTemplate = useCreateFestivalTemplate();
  const updateTemplate = useUpdateFestivalTemplate();
  const deleteTemplate = useDeleteFestivalTemplate();
  const { toast } = useToast();
  
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<z.infer<typeof templateSchema>>({
    resolver: zodResolver(templateSchema),
    defaultValues: { festival: "", message: "", emoji: "", isActive: true },
  });

  const openNewTemplate = () => {
    setEditingId(null);
    form.reset({ festival: "", message: "Happy {festival} from Spice Garden! Enjoy 10% off with code: FEST10", emoji: "", isActive: true });
    setIsDialogOpen(true);
  };

  const openEditTemplate = (item: any) => {
    setEditingId(item.id);
    form.reset({
      festival: item.festival,
      message: item.message,
      emoji: item.emoji || "",
      isActive: item.isActive,
    });
    setIsDialogOpen(true);
  };

  const onSubmit = (values: z.infer<typeof templateSchema>) => {
    if (editingId) {
      updateTemplate.mutate({ id: editingId, data: values }, {
        onSuccess: () => {
          toast({ title: "Success", description: "Template updated" });
          setIsDialogOpen(false);
        }
      });
    } else {
      createTemplate.mutate({ data: values }, {
        onSuccess: () => {
          toast({ title: "Success", description: "Template created" });
          setIsDialogOpen(false);
        }
      });
    }
  };

  const handleDelete = (id: number) => {
    if(confirm("Are you sure?")) {
      deleteTemplate.mutate({ id }, {
        onSuccess: () => toast({ title: "Deleted", description: "Template removed" })
      });
    }
  };

  const handleBulkWhatsApp = (templateMessage: string, festival: string) => {
    if (leads.length === 0) {
      toast({ title: "No Leads", description: "You don't have any leads to message.", variant: "destructive" });
      return;
    }
    
    // In a real app, you might use a bulk messaging API or open multiple tabs.
    // For this mockup, we'll generate a comma-separated list of WhatsApp links.
    const message = templateMessage.replace("{festival}", festival);
    const encodedMessage = encodeURIComponent(message);
    
    const links = leads.map(l => {
      const phone = l.whatsapp || l.phone;
      return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodedMessage}`;
    });
    
    // Just opening the first one as an example
    if (links[0]) {
      window.open(links[0], "_blank");
      toast({ title: "Opening WhatsApp", description: `Opening draft message for the first lead (${leads[0].name}). Bulk messaging requires business API.` });
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-serif font-bold text-foreground">Festival Greetings</h2>
        <Button onClick={openNewTemplate}><Plus className="w-4 h-4 mr-2" /> Add Template</Button>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editingId ? "Edit Template" : "New Template"}</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="festival" render={({ field }) => (
                <FormItem>
                  <FormLabel>Festival</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select festival" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {FESTIVALS.map(f => (
                        <SelectItem key={f} value={f}>{f}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="message" render={({ field }) => (
                <FormItem>
                  <FormLabel>Message Template (Use {'{festival}'} for dynamic name)</FormLabel>
                  <FormControl><Textarea className="min-h-[100px]" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="isActive" render={({ field }) => (
                <FormItem className="flex items-center gap-2 space-y-0 pt-4">
                  <FormLabel>Active</FormLabel>
                  <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                </FormItem>
              )} />
              <Button type="submit" className="w-full">{editingId ? "Save Changes" : "Create Template"}</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Festival</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {templates.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="text-center py-8">No templates found.</TableCell></TableRow>
            ) : (
              templates.map((template) => (
                <TableRow key={template.id}>
                  <TableCell className="font-medium">{template.festival}</TableCell>
                  <TableCell className="max-w-md truncate">{template.message}</TableCell>
                  <TableCell>{template.isActive ? 'Active' : 'Draft'}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm" onClick={() => handleBulkWhatsApp(template.message, template.festival)} title="Send to all leads">
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => openEditTemplate(template)}><Edit2 className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDelete(template.id)}><Trash2 className="w-4 h-4" /></Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
