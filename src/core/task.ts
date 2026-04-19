export interface Task {
  id?: string;
  description: string;
  requirements: string[];
  constraints?: string[];
  deploy?: boolean;
  deployTarget?: string;
}

export interface Step {
  id: string;
  taskId: string;
  order: number;
  action: 'create' | 'update' | 'delete' | 'execute' | 'test' | 'deploy';
  target: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  result?: StepResult;
  dependencies: string[];
}

export interface StepResult {
  success: boolean;
  output?: string;
  error?: string;
  artifacts?: string[];
  duration?: number;
}

export interface ExecutionResult {
  taskId: string;
  success: boolean;
  steps: Step[];
  artifacts: string[];
  deployment?: DeploymentResult;
  duration: number;
  errors: string[];
}

export interface DeploymentResult {
  target: string;
  url?: string;
  status: 'success' | 'failed';
  message?: string;
  endpoints?: string[];
}

export class TaskManager {
  private tasks: Map<string, Task> = new Map();
  private steps: Map<string, Step[]> = new Map();
  
  create(task: Omit<Task, 'id'>): Task {
    const id = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const fullTask = { ...task, id };
    this.tasks.set(id, fullTask);
    return fullTask;
  }
  
  get(id: string): Task | undefined {
    return this.tasks.get(id);
  }
  
  addStep(taskId: string, step: Omit<Step, 'id' | 'taskId' | 'status'>): Step {
    const fullStep: Step = {
      ...step,
      id: `step-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      taskId,
      status: 'pending'
    };
    
    const taskSteps = this.steps.get(taskId) || [];
    taskSteps.push(fullStep);
    this.steps.set(taskId, taskSteps);
    
    return fullStep;
  }
  
  getSteps(taskId: string): Step[] {
    return this.steps.get(taskId) || [];
  }
  
  updateStep(stepId: string, updates: Partial<Step>): void {
    for (const steps of this.steps.values()) {
      const step = steps.find(s => s.id === stepId);
      if (step) {
        Object.assign(step, updates);
        break;
      }
    }
  }
}
