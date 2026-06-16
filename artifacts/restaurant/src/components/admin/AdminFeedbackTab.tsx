import { useGetFeedback, useDeleteFeedback } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminFeedbackTab() {
  const { data: feedback = [], isLoading } = useGetFeedback();
  const deleteFeedback = useDeleteFeedback();
  const { toast } = useToast();

  const handleDelete = (id: number) => {
    if(confirm("Delete this feedback?")) {
      deleteFeedback.mutate({ id }, {
        onSuccess: () => toast({ title: "Deleted", description: "Feedback removed" })
      });
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Customer Feedback</h2>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Comment</TableHead>
              <TableHead>Suggestions</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {feedback.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8">No feedback found.</TableCell></TableRow>
            ) : (
              feedback.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{new Date(item.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    {item.name}<br/>
                    <span className="text-xs text-muted-foreground">{item.phone || item.email}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex text-yellow-500">
                      {[...Array(item.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[300px] truncate" title={item.comment || ""}>{item.comment}</TableCell>
                  <TableCell className="max-w-[200px] truncate text-muted-foreground">{item.suggestions || "-"}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDelete(item.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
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
