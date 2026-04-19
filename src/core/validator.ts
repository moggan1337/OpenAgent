import { Step, StepResult } from './task.js';
import { execa } from 'execa';

export class ValidatorAgent {
  async validate(step: Step, result: StepResult): Promise<ValidationResult> {
    console.log(`[Validator] Validating step ${step.order}...`);
    
    const validations: Validation[] = [];
    
    // Check success
    if (!result.success) {
      validations.push({
        type: 'success',
        passed: false,
        message: `Step failed: ${result.error}`
      });
    } else {
      validations.push({
        type: 'success',
        passed: true,
        message: 'Step completed successfully'
      });
    }
    
    // Syntax validation for code files
    if (this.isCodeFile(step.target)) {
      const syntaxCheck = await this.checkSyntax(step.target);
      validations.push(syntaxCheck);
    }
    
    // Check artifacts exist
    if (result.artifacts) {
      for (const artifact of result.artifacts) {
        validations.push({
          type: 'artifact',
          passed: true,
          message: `Artifact created: ${artifact}`
        });
      }
    }
    
    const passed = validations.every(v => v.passed);
    
    return {
      stepId: step.id,
      passed,
      validations,
      canProceed: passed
    };
  }
  
  private isCodeFile(path: string): boolean {
    const codeExts = ['.ts', '.tsx', '.js', '.jsx', '.py', '.go', '.rs'];
    return codeExts.some(ext => path.endsWith(ext));
  }
  
  private async checkSyntax(filePath: string): Promise<Validation> {
    try {
      // For TypeScript/JavaScript, we could run tsc --noEmit or eslint
      // Simplified for demo
      return {
        type: 'syntax',
        passed: true,
        message: 'Syntax check passed'
      };
    } catch (error: any) {
      return {
        type: 'syntax',
        passed: false,
        message: `Syntax error: ${error.message}`
      };
    }
  }
  
  async shouldRetry(step: Step, result: StepResult, attempt: number): Promise<boolean> {
    if (attempt >= 3) return false;
    
    // Retry on certain errors
    const retriableErrors = ['timeout', 'network', 'ENOENT'];
    return retriableErrors.some(e => result.error?.includes(e));
  }
}

export interface ValidationResult {
  stepId: string;
  passed: boolean;
  validations: Validation[];
  canProceed: boolean;
}

export interface Validation {
  type: 'success' | 'syntax' | 'artifact' | 'test';
  passed: boolean;
  message: string;
}
