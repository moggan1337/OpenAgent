import { Task, Step } from './task.js';

export interface Plan {
  steps: PlanStep[];
  estimatedDuration: number;
  risks: string[];
}

export interface PlanStep {
  id: string;
  order: number;
  action: Step['action'];
  target: string;
  description: string;
  dependencies: string[];
  confidence: number;
}

export class PlannerAgent {
  async createPlan(task: Task): Promise<Plan> {
    console.log(`[Planner] Creating plan for: ${task.description}`);
    
    const plan = this.generatePlan(task);
    
    console.log(`[Planner] Generated ${plan.steps.length} steps`);
    
    return plan;
  }
  
  private generatePlan(task: Task): Plan {
    const steps: PlanStep[] = [];
    let stepId = 1;
    
    const addStep = (action: Step['action'], target: string, description: string, deps: string[] = []): PlanStep => {
      const id = `step-${stepId}`;
      steps.push({
        id,
        order: stepId++,
        action,
        target,
        description,
        dependencies: deps,
        confidence: 0.85
      });
      return steps[steps.length - 1];
    };
    
    // Analyze task and generate steps
    if (task.description.toLowerCase().includes('api') || 
        task.description.toLowerCase().includes('rest')) {
      addStep('create', 'src/routes/api.ts', 'Create API routes');
      addStep('create', 'src/models/types.ts', 'Create type definitions');
      addStep('update', 'src/app.ts', 'Integrate routes', ['step-1']);
      addStep('test', 'src/routes/api.test.ts', 'Write API tests', ['step-1', 'step-3']);
    }
    
    if (task.description.toLowerCase().includes('auth') ||
        task.description.toLowerCase().includes('login') ||
        task.description.toLowerCase().includes('register')) {
      addStep('create', 'src/middleware/auth.ts', 'Create auth middleware', ['step-2']);
      addStep('create', 'src/routes/auth.ts', 'Create auth routes', ['step-2']);
      addStep('test', 'src/middleware/auth.test.ts', 'Test auth middleware', ['step-5']);
    }
    
    if (task.description.toLowerCase().includes('react') ||
        task.description.toLowerCase().includes('frontend') ||
        task.description.toLowerCase().includes('ui')) {
      addStep('create', 'src/components/LoginForm.tsx', 'Create Login component');
      addStep('create', 'src/pages/LoginPage.tsx', 'Create Login page', ['step-8']);
    }
    
    if (task.deploy) {
      addStep('create', 'Dockerfile', 'Create Dockerfile');
      addStep('create', '.github/workflows/deploy.yml', 'Create CI/CD workflow');
      const deployStep = addStep('deploy', task.deployTarget || 'docker', 'Deploy application', ['step-3', 'step-10', 'step-11']);
      deployStep.confidence = 0.7;
    }
    
    // Default steps if nothing matched
    if (steps.length === 0) {
      addStep('create', `src/main.ts`, 'Create main implementation');
      addStep('test', `src/main.test.ts`, 'Create tests', ['step-1']);
    }
    
    return {
      steps,
      estimatedDuration: steps.length * 5,
      risks: this.assessRisks(steps)
    };
  }
  
  private assessRisks(steps: PlanStep[]): string[] {
    const risks: string[] = [];
    
    if (steps.some(s => s.action === 'deploy')) {
      risks.push('Deployment may fail due to configuration issues');
    }
    
    if (steps.some(s => s.dependencies.length > 2)) {
      risks.push('Complex dependencies may cause integration issues');
    }
    
    if (steps.length > 10) {
      risks.push('Large number of changes increases failure probability');
    }
    
    return risks;
  }
  
  async refinePlan(plan: Plan, feedback: string): Promise<Plan> {
    console.log(`[Planner] Refining plan based on feedback`);
    return plan;
  }
}
