import { useGetLoyaltyMembers, useUpdateLoyaltyMember } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminLoyaltyTab() {
  const { data: members = [], isLoading } = useGetLoyaltyMembers();
  const updateMember = useUpdateLoyaltyMember();
  const { toast } = useToast();

  const handlePoints = (id: number, currentPoints: number, delta: number) => {
    updateMember.mutate({ id, data: { points: currentPoints + delta } }, {
      onSuccess: () => toast({ title: "Points Updated", description: "Member points updated successfully" })
    });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Loyalty Members</h2>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Total Visits</TableHead>
              <TableHead>Points</TableHead>
              <TableHead className="text-right">Manage Points</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8">No members found.</TableCell></TableRow>
            ) : (
              members.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-medium">{member.name}</TableCell>
                  <TableCell>{member.phone}</TableCell>
                  <TableCell>{new Date(member.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>{member.totalVisits}</TableCell>
                  <TableCell className="font-bold text-primary">{member.points}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="icon" onClick={() => handlePoints(member.id, member.points, -10)}>
                        <Minus className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => handlePoints(member.id, member.points, 10)}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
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
