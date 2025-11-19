export type SchedulingAlgorithm = 'FCFS' | 'PRIORITY' | 'GREEDY' | 'OPTIMAL';

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  patientId?: string;
  algorithmUsed?: SchedulingAlgorithm;
}

export interface AlgorithmMetrics {
  algorithm: SchedulingAlgorithm;
  timeComplexity: string;
  spaceComplexity: string;
  executionTime: number;
  comparisons: number;
  swaps: number;
  description: string;
}

export class Patient {
  id: string;
  name: string;
  priority: number; // 1-5, where 5 is highest priority
  arrivalTime: number; // For FCFS algorithm
  appointmentTime?: string;

  constructor(name: string, priority: number = 3) {
    this.id = `patient-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    this.name = name;
    this.priority = priority;
    this.arrivalTime = Date.now();
  }

  bookAppointment(time: string) {
    this.appointmentTime = time;
  }
}

export class Doctor {
  id: string;
  name: string;
  specialization: string;
  schedule: TimeSlot[];
  maxPatients: number = 16;
  currentAlgorithm: SchedulingAlgorithm = 'FCFS';

  constructor(name: string, specialization: string) {
    this.id = `doctor-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    this.name = name;
    this.specialization = specialization;
    this.schedule = this.generateTimeSlots();
  }

  private generateTimeSlots(): TimeSlot[] {
    const slots: TimeSlot[] = [];
    const startHour = 9; // 9 AM
    const totalSlots = 16; // 16 patients in 8 hours (30 min each)

    for (let i = 0; i < totalSlots; i++) {
      const slotStartMinutes = startHour * 60 + i * 30;
      const slotEndMinutes = slotStartMinutes + 30;
      
      const startHourCalc = Math.floor(slotStartMinutes / 60);
      const startMin = slotStartMinutes % 60;
      const endHourCalc = Math.floor(slotEndMinutes / 60);
      const endMin = slotEndMinutes % 60;

      const formatTime = (hour: number, min: number) => {
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
        return `${displayHour}:${min.toString().padStart(2, '0')} ${period}`;
      };

      slots.push({
        id: `slot-${i}`,
        startTime: formatTime(startHourCalc, startMin),
        endTime: formatTime(endHourCalc, endMin),
        isBooked: false,
      });
    }

    return slots;
  }

  setAlgorithm(algorithm: SchedulingAlgorithm) {
    this.currentAlgorithm = algorithm;
  }

  bookSlot(slotId: string, patientId: string, algorithm: SchedulingAlgorithm): boolean {
    const bookedCount = this.schedule.filter(slot => slot.isBooked).length;
    
    if (bookedCount >= this.maxPatients) {
      return false;
    }

    const slot = this.schedule.find(s => s.id === slotId);
    if (slot && !slot.isBooked) {
      slot.isBooked = true;
      slot.patientId = patientId;
      slot.algorithmUsed = algorithm;
      return true;
    }
    
    return false;
  }

  cancelSlot(slotId: string): boolean {
    const slot = this.schedule.find(s => s.id === slotId);
    if (slot && slot.isBooked) {
      slot.isBooked = false;
      slot.patientId = undefined;
      slot.algorithmUsed = undefined;
      return true;
    }
    return false;
  }

  getAvailableSlots(): TimeSlot[] {
    return this.schedule.filter(slot => !slot.isBooked);
  }

  getBookedSlots(): TimeSlot[] {
    return this.schedule.filter(slot => slot.isBooked);
  }

  resetSchedule() {
    this.schedule.forEach(slot => {
      slot.isBooked = false;
      slot.patientId = undefined;
      slot.algorithmUsed = undefined;
    });
  }
}
