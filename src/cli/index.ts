#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { config } from 'dotenv';
import { OpenAgent, AgentConfig } from '../core/agent.js';
import { Task } from '../core/task.js';

// Load environment
config();

const program = new Command();

program
  .name('openagent')
  .description('🤖 Autonomous AI coding agent - plans, executes, and ships code independently')
  .version('1.0.0');

program
  .command('run')
  .description('Run an autonomous task')
  .argument('<task>', 'Task description')
  .option('-d, --dry-run', 'Preview changes without executing', false)
  .option('-v, --verbose', 'Verbose output', true)
  .option('-p, --provider <provider>', 'AI provider', 'anthropic')
  .option('-m, --model <model>', 'AI model', 'claude-opus-4-20250514')
  .option('--deploy <target>', 'Deploy target (docker, aws, gcp)')
  .option('--max-iterations <n>', 'Max iterations', '50')
  .action(async (task, options) => {
    const cfg: AgentConfig = {
      provider: options.provider,
      model: options.model,
      dryRun: options.dryRun,
      verbose: options.verbose,
      maxIterations: parseInt(options.maxIterations)
    };
    
    const agent = new OpenAgent(cfg);
    
    const taskObj: Task = {
      description: task,
      requirements: [],
      deploy: !!options.deploy,
      deployTarget: options.deploy
    };
    
    const result = await agent.execute(taskObj);
    
    process.exit(result.success ? 0 : 1);
  });

program
  .command('plan')
  .description('Plan a task without executing')
  .argument('<task>', 'Task description')
  .action(async (task) => {
    const { PlannerAgent } = await import('../core/planner.js');
    const planner = new PlannerAgent();
    
    console.log(chalk.blue(`\n🧠 Planning: ${task}\n`));
    
    const taskObj: Task = { description: task, requirements: [] };
    const plan = await planner.createPlan(taskObj);
    
    console.log(chalk.cyan('📋 Execution Plan:\n'));
    
    plan.steps.forEach(step => {
      const deps = step.dependencies.length > 0 
        ? chalk.gray(` (deps: ${step.dependencies.join(', ')})`) 
        : '';
      console.log(`   ${step.order}. ${chalk.green(step.action)} ${step.target}${deps}`);
      console.log(chalk.gray(`      ${step.description}`));
    });
    
    console.log(chalk.cyan(`\n⏱️  Estimated time: ${plan.estimatedDuration} minutes`));
    
    if (plan.risks.length > 0) {
      console.log(chalk.yellow(`\n⚠️  Risks:`));
      plan.risks.forEach(risk => console.log(chalk.gray(`   • ${risk}`)));
    }
    
    console.log('');
  });

program.parse();
