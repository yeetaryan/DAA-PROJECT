import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserPlus } from "lucide-react";

interface AddPatientFormProps {
  onAddPatient: (name: string, priority: number) => void;
}

export const AddPatientForm = ({ onAddPatient }: AddPatientFormProps) => {
  const [name, setName] = useState("");
  const [priority, setPriority] = useState("3");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAddPatient(name.trim(), parseInt(priority));
      setName("");
      setPriority("3");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserPlus className="h-5 w-5 text-primary" />
          Add Patient Request
        </CardTitle>
        <CardDescription>Add a new scheduling request with priority</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="patient-name">Patient/Request Name</Label>
            <Input
              id="patient-name"
              placeholder="Patient A"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="priority">Priority Level</Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger id="priority">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 - Critical (Highest)</SelectItem>
                <SelectItem value="4">4 - High</SelectItem>
                <SelectItem value="3">3 - Medium</SelectItem>
                <SelectItem value="2">2 - Low</SelectItem>
                <SelectItem value="1">1 - Minimal</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" className="w-full">
            Add Patient
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
