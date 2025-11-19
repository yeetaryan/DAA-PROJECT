import { SchedulingAlgorithm } from "@/types/scheduler";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, Clock, Zap, Target } from "lucide-react";

interface AlgorithmSelectorProps {
  selectedAlgorithm: SchedulingAlgorithm;
  onSelectAlgorithm: (algorithm: SchedulingAlgorithm) => void;
}

const algorithms = [
  {
    name: 'FCFS' as SchedulingAlgorithm,
    icon: Clock,
    title: 'First-Come-First-Served',
    complexity: 'O(n log n)',
    color: 'hsl(200, 100%, 50%)',
    description: 'Processes requests in order of arrival',
  },
  {
    name: 'PRIORITY' as SchedulingAlgorithm,
    icon: Target,
    title: 'Priority Scheduling',
    complexity: 'O(n log n)',
    color: 'hsl(280, 70%, 55%)',
    description: 'Schedules based on priority levels',
  },
  {
    name: 'GREEDY' as SchedulingAlgorithm,
    icon: Zap,
    title: 'Greedy Algorithm',
    complexity: 'O(n log n)',
    color: 'hsl(142, 71%, 45%)',
    description: 'Makes locally optimal choices',
  },
  {
    name: 'OPTIMAL' as SchedulingAlgorithm,
    icon: Brain,
    title: 'Optimal Scheduling',
    complexity: 'O(n log n)',
    color: 'hsl(33, 100%, 50%)',
    description: 'Balances priority with wait time',
  },
];

export const AlgorithmSelector = ({ selectedAlgorithm, onSelectAlgorithm }: AlgorithmSelectorProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Scheduling Algorithms</CardTitle>
        <CardDescription>
          Select an algorithm to analyze its performance
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {algorithms.map((algo) => {
          const Icon = algo.icon;
          const isSelected = selectedAlgorithm === algo.name;
          
          return (
            <Button
              key={algo.name}
              variant={isSelected ? "default" : "outline"}
              className="w-full h-auto p-4 justify-start"
              onClick={() => onSelectAlgorithm(algo.name)}
            >
              <div className="flex items-start gap-3 w-full">
                <div 
                  className="p-2 rounded-md mt-0.5"
                  style={{ 
                    backgroundColor: isSelected ? 'rgba(255,255,255,0.2)' : `${algo.color}15`,
                  }}
                >
                  <Icon 
                    className="h-5 w-5" 
                    style={{ color: isSelected ? 'white' : algo.color }}
                  />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold mb-1">{algo.title}</div>
                  <div className={`text-xs mb-1 ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {algo.description}
                  </div>
                  <Badge 
                    variant={isSelected ? "secondary" : "outline"} 
                    className="text-xs"
                  >
                    {algo.complexity}
                  </Badge>
                </div>
              </div>
            </Button>
          );
        })}
      </CardContent>
    </Card>
  );
};
