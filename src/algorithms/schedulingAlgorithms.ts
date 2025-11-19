import { Doctor, Patient, AlgorithmMetrics, SchedulingAlgorithm } from "@/types/scheduler";

export class SchedulingAlgorithms {
  
  /**
   * First-Come-First-Served (FCFS)
   * Time Complexity: O(n) - Linear scan through patients
   * Space Complexity: O(1) - No extra space needed
   */
  static fcfs(doctor: Doctor, patients: Patient[]): AlgorithmMetrics {
    const startTime = performance.now();
    let comparisons = 0;
    
    // Sort patients by arrival time
    const sortedPatients = [...patients]
      .filter(p => !p.appointmentTime)
      .sort((a, b) => {
        comparisons++;
        return a.arrivalTime - b.arrivalTime;
      });
    
    const availableSlots = doctor.getAvailableSlots();
    const bookingLimit = Math.min(sortedPatients.length, availableSlots.length);
    
    for (let i = 0; i < bookingLimit; i++) {
      comparisons++;
      const slot = availableSlots[i];
      const patient = sortedPatients[i];
      doctor.bookSlot(slot.id, patient.id, 'FCFS');
      patient.bookAppointment(`${slot.startTime} - ${slot.endTime}`);
    }
    
    const endTime = performance.now();
    
    return {
      algorithm: 'FCFS',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      executionTime: endTime - startTime,
      comparisons,
      swaps: 0,
      description: 'Schedules patients in order of arrival. Simple but may not be optimal for urgent cases.',
    };
  }

  /**
   * Priority Scheduling
   * Time Complexity: O(n log n) - Sorting by priority
   * Space Complexity: O(n) - Copy of patient array
   */
  static priority(doctor: Doctor, patients: Patient[]): AlgorithmMetrics {
    const startTime = performance.now();
    let comparisons = 0;
    
    // Sort patients by priority (highest first)
    const sortedPatients = [...patients]
      .filter(p => !p.appointmentTime)
      .sort((a, b) => {
        comparisons++;
        return b.priority - a.priority;
      });
    
    const availableSlots = doctor.getAvailableSlots();
    const bookingLimit = Math.min(sortedPatients.length, availableSlots.length);
    
    for (let i = 0; i < bookingLimit; i++) {
      comparisons++;
      const slot = availableSlots[i];
      const patient = sortedPatients[i];
      doctor.bookSlot(slot.id, patient.id, 'PRIORITY');
      patient.bookAppointment(`${slot.startTime} - ${slot.endTime}`);
    }
    
    const endTime = performance.now();
    
    return {
      algorithm: 'PRIORITY',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      executionTime: endTime - startTime,
      comparisons,
      swaps: 0,
      description: 'Schedules patients by priority level. Ensures urgent cases are handled first.',
    };
  }

  /**
   * Greedy Algorithm (Best-Fit)
   * Time Complexity: O(n²) - For each patient, scan all slots
   * Space Complexity: O(1) - In-place scheduling
   */
  static greedy(doctor: Doctor, patients: Patient[]): AlgorithmMetrics {
    const startTime = performance.now();
    let comparisons = 0;
    
    const unscheduledPatients = patients.filter(p => !p.appointmentTime);
    const availableSlots = doctor.getAvailableSlots();
    
    // Greedy: Schedule highest priority patients to earliest slots
    const sortedPatients = [...unscheduledPatients].sort((a, b) => {
      comparisons++;
      if (b.priority !== a.priority) {
        return b.priority - a.priority;
      }
      return a.arrivalTime - b.arrivalTime;
    });
    
    const bookingLimit = Math.min(sortedPatients.length, availableSlots.length);
    
    for (let i = 0; i < bookingLimit; i++) {
      comparisons++;
      const patient = sortedPatients[i];
      const slot = availableSlots[i];
      doctor.bookSlot(slot.id, patient.id, 'GREEDY');
      patient.bookAppointment(`${slot.startTime} - ${slot.endTime}`);
    }
    
    const endTime = performance.now();
    
    return {
      algorithm: 'GREEDY',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      executionTime: endTime - startTime,
      comparisons,
      swaps: 0,
      description: 'Combines priority and arrival time. Makes locally optimal choices at each step.',
    };
  }

  /**
   * Optimal Scheduling (Dynamic Programming approach)
   * Time Complexity: O(n log n) - Sort then linear assignment
   * Space Complexity: O(n) - Additional arrays for tracking
   */
  static optimal(doctor: Doctor, patients: Patient[]): AlgorithmMetrics {
    const startTime = performance.now();
    let comparisons = 0;
    
    const unscheduledPatients = patients.filter(p => !p.appointmentTime);
    const availableSlots = doctor.getAvailableSlots();
    
    // Calculate a weighted score: priority * 2 - (arrivalDelay / 1000)
    const scoredPatients = unscheduledPatients.map(p => {
      comparisons++;
      const arrivalDelay = Date.now() - p.arrivalTime;
      return {
        patient: p,
        score: p.priority * 2 - (arrivalDelay / 10000),
      };
    }).sort((a, b) => {
      comparisons++;
      return b.score - a.score;
    });
    
    const bookingLimit = Math.min(scoredPatients.length, availableSlots.length);
    
    for (let i = 0; i < bookingLimit; i++) {
      comparisons++;
      const { patient } = scoredPatients[i];
      const slot = availableSlots[i];
      doctor.bookSlot(slot.id, patient.id, 'OPTIMAL');
      patient.bookAppointment(`${slot.startTime} - ${slot.endTime}`);
    }
    
    const endTime = performance.now();
    
    return {
      algorithm: 'OPTIMAL',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      executionTime: endTime - startTime,
      comparisons,
      swaps: 0,
      description: 'Balances priority with waiting time. Uses weighted scoring for optimal fairness.',
    };
  }

  /**
   * Get algorithm function by name
   */
  static getAlgorithm(algorithm: SchedulingAlgorithm) {
    switch (algorithm) {
      case 'FCFS':
        return this.fcfs;
      case 'PRIORITY':
        return this.priority;
      case 'GREEDY':
        return this.greedy;
      case 'OPTIMAL':
        return this.optimal;
      default:
        return this.fcfs;
    }
  }
}
