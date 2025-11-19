import { Doctor, Patient } from "@/types/scheduler";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";

interface ScheduleVisualizationProps {
  doctor: Doctor;
  patients: Patient[];
}

const getAlgorithmColor = (algo: string | undefined) => {
  switch (algo) {
    case 'FCFS': return 'hsl(200, 100%, 50%)';
    case 'PRIORITY': return 'hsl(280, 70%, 55%)';
    case 'GREEDY': return 'hsl(142, 71%, 45%)';
    case 'OPTIMAL': return 'hsl(33, 100%, 50%)';
    default: return 'hsl(220, 15%, 88%)';
  }
};

export const ScheduleVisualization = ({ doctor, patients }: ScheduleVisualizationProps) => {
  const getPatientName = (patientId: string) => {
    return patients.find(p => p.id === patientId)?.name || "Unknown";
  };

  const getPatientPriority = (patientId: string) => {
    return patients.find(p => p.id === patientId)?.priority || 0;
  };

  const bookedSlots = doctor.getBookedSlots();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Schedule: {doctor.name}
        </CardTitle>
        <CardDescription>
          {bookedSlots.length}/{doctor.maxPatients} slots filled
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-[600px] overflow-y-auto">
          {doctor.schedule.map((slot) => {
            const bgColor = slot.isBooked ? getAlgorithmColor(slot.algorithmUsed) : 'transparent';
            
            return (
              <div
                key={slot.id}
                className={`p-3 rounded-md border transition-all ${
                  slot.isBooked
                    ? "border-primary shadow-sm"
                    : "border-border"
                }`}
                style={{
                  backgroundColor: slot.isBooked ? `${bgColor}15` : 'transparent',
                  borderColor: slot.isBooked ? bgColor : undefined,
                }}
              >
                <div className="font-medium text-xs mb-2">
                  {slot.startTime}
                </div>
                {slot.isBooked && slot.patientId ? (
                  <div className="space-y-1">
                    <div className="text-xs font-semibold truncate">
                      {getPatientName(slot.patientId)}
                    </div>
                    <div className="flex items-center gap-1 flex-wrap">
                      <Badge 
                        variant="outline" 
                        className="text-[10px] px-1 py-0"
                      >
                        P{getPatientPriority(slot.patientId)}
                      </Badge>
                      {slot.algorithmUsed && (
                        <Badge 
                          className="text-[10px] px-1 py-0"
                          style={{
                            backgroundColor: bgColor,
                            color: 'white',
                          }}
                        >
                          {slot.algorithmUsed}
                        </Badge>
                      )}
                    </div>
                  </div>
                ) : (
                  <Badge variant="outline" className="text-[10px]">
                    Free
                  </Badge>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
