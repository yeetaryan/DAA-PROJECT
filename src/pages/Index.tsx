import { useState } from "react";
import { Doctor, Patient, AlgorithmMetrics, SchedulingAlgorithm } from "@/types/scheduler";
import { SchedulingAlgorithms } from "@/algorithms/schedulingAlgorithms";
import { AddPatientForm } from "@/components/AddPatientForm";
import { AlgorithmSelector } from "@/components/AlgorithmSelector";
import { ComplexityAnalysis } from "@/components/ComplexityAnalysis";
import { PatientList } from "@/components/PatientList";
import { ScheduleVisualization } from "@/components/ScheduleVisualization";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Brain, RotateCcw, Play } from "lucide-react";

const Index = () => {
  const [doctor] = useState<Doctor>(() => new Doctor("Resource Manager", "CPU Scheduler"));
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<SchedulingAlgorithm>('FCFS');
  const [metrics, setMetrics] = useState<AlgorithmMetrics | null>(null);

  const handleAddPatient = (name: string, priority: number) => {
    const newPatient = new Patient(name, priority);
    setPatients([...patients, newPatient]);
    toast.success(`Request "${name}" added to queue`);
  };

  const handleRunAlgorithm = () => {
    if (patients.filter(p => !p.appointmentTime).length === 0) {
      toast.error("No unscheduled requests in queue");
      return;
    }

    // Reset all appointments
    patients.forEach(p => {
      p.appointmentTime = undefined;
    });
    doctor.resetSchedule();

    // Run selected algorithm
    const algorithmFunc = SchedulingAlgorithms.getAlgorithm(selectedAlgorithm);
    const newMetrics = algorithmFunc(doctor, patients);
    
    setMetrics(newMetrics);
    setPatients([...patients]);
    
    toast.success(`${selectedAlgorithm} algorithm executed successfully`);
  };

  const handleReset = () => {
    doctor.resetSchedule();
    patients.forEach(p => {
      p.appointmentTime = undefined;
    });
    setPatients([...patients]);
    setMetrics(null);
    toast.info("Schedule reset");
  };

  const handleClearAll = () => {
    doctor.resetSchedule();
    setPatients([]);
    setMetrics(null);
    toast.info("All data cleared");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  Scheduling Algorithms Analyzer
                </h1>
                <p className="text-muted-foreground">
                  Design & Analysis of Algorithms - CPU Scheduling Simulation
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleReset} size="sm">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset Schedule
              </Button>
              <Button variant="destructive" onClick={handleClearAll} size="sm">
                Clear All
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Controls */}
          <div className="space-y-6">
            <AddPatientForm onAddPatient={handleAddPatient} />
            
            <AlgorithmSelector
              selectedAlgorithm={selectedAlgorithm}
              onSelectAlgorithm={setSelectedAlgorithm}
            />

            <Button 
              onClick={handleRunAlgorithm} 
              className="w-full h-14 text-lg"
              size="lg"
            >
              <Play className="h-5 w-5 mr-2" />
              Run {selectedAlgorithm} Algorithm
            </Button>

            <PatientList patients={patients} />
          </div>

          {/* Right Column - Visualization and Analysis */}
          <div className="lg:col-span-2 space-y-6">
            <ComplexityAnalysis metrics={metrics} />
            <ScheduleVisualization doctor={doctor} patients={patients} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
