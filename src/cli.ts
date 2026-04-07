#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { organizeFiles } from './core/organizer.js';
import { loadConfig } from './utils/configManager.js';

const program = new Command();

program
  .name('file-organizer')
  .description('Automatic file organization CLI tool')
  .version('1.0.0');

program
  .command('organize')
  .description('Organize files in a directory')
  .option('-d, --directory <path>', 'Directory to organize', process.cwd())
  .option('--dry-run', 'Preview changes without applying them')
  .action(async (options) => {
    try {
      const config = await loadConfig();
      const results = await organizeFiles(options.directory, config, options.dryRun);
      
      console.log(chalk.green('\n✅ Organization complete!'));
      console.log(chalk.cyan(`Files moved: ${results.moved}`));
      console.log(chalk.cyan(`Errors: ${results.errors}`));
    } catch (error) {
      console.error(chalk.red('❌ Error:'), error);
      process.exit(1);
    }
  });

program
  .command('config')
  .description('Manage configuration')
  .action(() => {
    console.log(chalk.blue('📋 Configuration management coming soon!'));
  });

program.parse();
