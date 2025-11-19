import { Patient } from "@/types/scheduler";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, AlertCircle } from "lucide-react";

interface PatientListProps {
  patients: Patient[];
}

const getPriorityColor = (priority: number) => {
  switch (priority) {
    case 5: return "destructive";
    case 4: return "default";
    case 3: return "secondary";
    case 2: return "outline";
    case 1: return "outline";
    default: return "outline";
  }
};

const getPriorityLabel = (priority: number) => {
  switch (priority) {
    case 5: return "Critical";
    case 4: return "High";
    case 3: return "Medium";
    case 2: return "Low";
    case 1: return "Minimal";
    default: return "Unknown";
  }
};

export const PatientList = ({ patients }: PatientListProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          Request Queue ({patients.length})
        </CardTitle>
        <CardDescription>All scheduling requests with priority levels</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {patients.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No requests in queue
            </p>
          ) : (
            patients.map((patient) => (
              <div
                key={patient.id}
                className="p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <h3 className="font-semibold">{patient.name}</h3>
                    <div className="flex items-center gap-2">
                      <Badge variant={getPriorityColor(patient.priority)} className="text-xs">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        P{patient.priority}: {getPriorityLabel(patient.priority)}
                      </Badge>
                      {patient.appointmentTime ? (
                        <Badge className="bg-success text-success-foreground text-xs">
                          <Clock className="h-3 w-3 mr-1" />
                          Scheduled
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs">
                          Waiting
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                {patient.appointmentTime && (
                  <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {patient.appointmentTime}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};
