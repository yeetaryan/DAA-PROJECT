import { AlgorithmMetrics } from "@/types/scheduler";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Database, GitCompare, ArrowLeftRight } from "lucide-react";

interface ComplexityAnalysisProps {
  metrics: AlgorithmMetrics | null;
}

export const ComplexityAnalysis = ({ metrics }: ComplexityAnalysisProps) => {
  if (!metrics) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Complexity Analysis</CardTitle>
          <CardDescription>Run an algorithm to see performance metrics</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-8 text-muted-foreground">
          No algorithm executed yet
        </CardContent>
      </Card>
    );
  }

  const getAlgorithmColor = (algo: string) => {
    switch (algo) {
      case 'FCFS': return 'hsl(200, 100%, 50%)';
      case 'PRIORITY': return 'hsl(280, 70%, 55%)';
      case 'GREEDY': return 'hsl(142, 71%, 45%)';
      case 'OPTIMAL': return 'hsl(33, 100%, 50%)';
      default: return 'hsl(263, 70%, 50%)';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Complexity Analysis</CardTitle>
            <CardDescription>{metrics.description}</CardDescription>
          </div>
          <Badge 
            style={{ 
              backgroundColor: getAlgorithmColor(metrics.algorithm),
              color: 'white',
            }}
          >
            {metrics.algorithm}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Time Complexity
            </div>
            <div className="text-2xl font-bold font-mono">
              {metrics.timeComplexity}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Database className="h-4 w-4" />
              Space Complexity
            </div>
            <div className="text-2xl font-bold font-mono">
              {metrics.spaceComplexity}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <GitCompare className="h-4 w-4" />
              Comparisons
            </div>
            <div className="text-2xl font-bold">
              {metrics.comparisons}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ArrowLeftRight className="h-4 w-4" />
              Execution Time
            </div>
            <div className="text-2xl font-bold">
              {metrics.executionTime.toFixed(3)}ms
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
