#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const ora = require('ora');
const inquirer = require('inquirer');
const simpleGit = require('simple-git');
const axios = require('axios');
const Conf = require('conf');

const config = new Conf({ projectName: 'commitcraft' });
const git = simpleGit();

const API_URL = process.env.COMMITCRAFT_API_URL || 'http://localhost:5000/api';

// ASCII Art Logo
const logo = `
╔═══════════════════════════════════════╗
║                                       ║
║   ╔═╗╔═╗╔╦╗╔╦╗╦╔╦╗╔═╗╦═╗╔═╗╔═╗╔╦╗   ║
║   ║  ║ ║║║║║║║║ ║ ║  ╠╦╝╠═╣╠╣  ║    ║
║   ╚═╝╚═╝╩ ╩╩ ╩╩ ╩ ╚═╝╩╚═╩ ╩╚   ╩    ║
║                                       ║
║   AI-Powered Commit Messages          ║
╚═══════════════════════════════════════╝
`;

program
  .name('commitcraft')
  .description('AI-powered commit message generator')
  .version('1.0.0');

/**
 * Initialize CommitCraft CLI
 */
program
  .command('init')
  .description('Initialize CommitCraft (set API key)')
  .action(async () => {
    console.log(chalk.cyan(logo));

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'apiKey',
        message: 'Enter your CommitCraft API key:',
        validate: (input) => input.length > 0 || 'API key is required'
      }
    ]);

    config.set('apiKey', answers.apiKey);
    console.log(chalk.green('✓ API key saved successfully!'));
    console.log(chalk.gray('\nYou can now use: commitcraft generate'));
  });

/**
 * Generate commit message
 */
program
  .command('generate')
  .alias('gen')
  .description('Generate commit message from staged changes')
  .option('-s, --style <style>', 'Commit style (conventional, simple)', 'conventional')
  .option('-l, --length <length>', 'Message length (short, medium, long)', 'medium')
  .option('--staged', 'Use only staged changes', false)
  .action(async (options) => {
    const spinner = ora('Analyzing changes...').start();

    try {
      // Check if API key is set
      const apiKey = config.get('apiKey');
      if (!apiKey) {
        spinner.fail('API key not found. Run: commitcraft init');
        return;
      }

      // Check if we're in a git repository
      const isRepo = await git.checkIsRepo();
      if (!isRepo) {
        spinner.fail('Not a git repository');
        return;
      }

      // Get git diff
      spinner.text = 'Reading git diff...';
      const diff = options.staged
        ? await git.diff(['--cached'])
        : await git.diff();

      if (!diff || diff.trim().length === 0) {
        spinner.fail('No changes detected. Stage some files first with: git add <files>');
        return;
      }

      // Generate commit message
      spinner.text = 'Generating commit message with AI...';

      // For demo, use local generation without API call
      const result = await generateCommitLocal(diff, options);

      spinner.succeed('Commit message generated!');

      // Display results
      console.log('\n' + chalk.cyan('═'.repeat(50)));
      console.log(chalk.bold.white('Generated Commit Message:'));
      console.log(chalk.cyan('═'.repeat(50)));
      console.log(chalk.green(result.commit));
      console.log(chalk.cyan('═'.repeat(50)));

      console.log(chalk.bold('\nQuality Score: ') + getQualityColor(result.qualityScore) + ` ${result.qualityScore}/100`);

      if (result.suggestions && result.suggestions.length > 0) {
        console.log(chalk.bold('\nSuggestions:'));
        result.suggestions.forEach(s => {
          console.log(chalk.yellow('  • ' + s));
        });
      }

      // Ask if user wants to commit
      const { shouldCommit } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'shouldCommit',
          message: 'Use this commit message?',
          default: true
        }
      ]);

      if (shouldCommit) {
        await git.commit(result.commit);
        console.log(chalk.green('\n✓ Changes committed successfully!'));
      } else {
        console.log(chalk.gray('\nCommit cancelled. You can manually commit with: git commit -m "your message"'));
      }

    } catch (error) {
      spinner.fail('Error: ' + error.message);
      console.error(chalk.red(error.stack));
    }
  });

/**
 * Check usage stats
 */
program
  .command('usage')
  .description('Check your current usage and limits')
  .action(async () => {
    const spinner = ora('Fetching usage stats...').start();

    try {
      const apiKey = config.get('apiKey');
      if (!apiKey) {
        spinner.fail('API key not found. Run: commitcraft init');
        return;
      }

      // Mock usage data (in production, call API)
      const usage = {
        commits: { used: 15, limit: 50, percentage: 30 },
        subscription: 'free',
        billingCycle: { daysRemaining: 11 }
      };

      spinner.succeed('Usage stats fetched!');

      console.log('\n' + chalk.cyan('═'.repeat(50)));
      console.log(chalk.bold.white('Your Usage Stats'));
      console.log(chalk.cyan('═'.repeat(50)));
      console.log(`Subscription: ${chalk.green(usage.subscription.toUpperCase())}`);
      console.log(`Commits: ${usage.commits.used}/${usage.commits.limit} (${usage.commits.percentage}%)`);
      console.log(`Days remaining: ${usage.billingCycle.daysRemaining}`);

      if (usage.subscription === 'free') {
        console.log(chalk.yellow('\n💡 Upgrade to Pro for unlimited commits!'));
        console.log(chalk.gray('   Visit: https://commitcraft.com/pricing'));
      }

    } catch (error) {
      spinner.fail('Error: ' + error.message);
    }
  });

/**
 * Analyze existing commit message
 */
program
  .command('analyze <message>')
  .description('Analyze quality of a commit message')
  .action(async (message) => {
    const spinner = ora('Analyzing commit message...').start();

    try {
      // Simple local analysis
      const score = calculateQualityScore(message);
      const suggestions = generateSuggestions(message, score);

      spinner.succeed('Analysis complete!');

      console.log('\n' + chalk.cyan('═'.repeat(50)));
      console.log(chalk.bold.white('Commit Message Analysis'));
      console.log(chalk.cyan('═'.repeat(50)));
      console.log(chalk.bold('Message: ') + message);
      console.log(chalk.bold('\nQuality Score: ') + getQualityColor(score) + ` ${score}/100`);

      if (suggestions.length > 0) {
        console.log(chalk.bold('\nSuggestions:'));
        suggestions.forEach(s => {
          console.log(chalk.yellow('  • ' + s));
        });
      }

    } catch (error) {
      spinner.fail('Error: ' + error.message);
    }
  });

// Helper functions

async function generateCommitLocal(diff, options) {
  // Simple local generation without API call (for demo)
  const analysis = analyzeDiff(diff);
  const type = detectCommitType(diff, analysis);
  const scope = analysis.mainFile ? `(${analysis.mainFile})` : '';

  let message = '';
  if (options.style === 'conventional') {
    message = `${type}${scope}: ${analysis.description}`;
  } else {
    message = analysis.description;
  }

  const qualityScore = calculateQualityScore(message);
  const suggestions = generateSuggestions(message, qualityScore);

  return {
    commit: message,
    qualityScore,
    suggestions
  };
}

function analyzeDiff(diff) {
  const lines = diff.split('\n');
  const filesChanged = [];
  let addedLines = 0;
  let deletedLines = 0;

  lines.forEach(line => {
    if (line.startsWith('+++') || line.startsWith('---')) {
      const file = line.substring(4).split('\t')[0];
      if (file !== '/dev/null' && !filesChanged.includes(file)) {
        filesChanged.push(file);
      }
    } else if (line.startsWith('+') && !line.startsWith('+++')) {
      addedLines++;
    } else if (line.startsWith('-') && !line.startsWith('---')) {
      deletedLines++;
    }
  });

  const description = inferDescription(filesChanged, addedLines, deletedLines);
  const mainFile = filesChanged[0] ? filesChanged[0].split('/').pop().replace(/\.[^/.]+$/, '') : null;

  return { filesChanged, addedLines, deletedLines, mainFile, description };
}

function detectCommitType(diff, analysis) {
  const diffLower = diff.toLowerCase();

  if (diffLower.includes('fix') || diffLower.includes('bug')) return 'fix';
  if (analysis.filesChanged.some(f => f.includes('test'))) return 'test';
  if (analysis.filesChanged.some(f => f.includes('.md') || f.includes('doc'))) return 'docs';
  if (diffLower.includes('refactor')) return 'refactor';
  if (analysis.addedLines > analysis.deletedLines * 2) return 'feat';

  return 'chore';
}

function inferDescription(files, added, deleted) {
  if (files.length === 0) return 'Update project files';

  const mainFile = files[0].split('/').pop().replace(/\.[^/.]+$/, '');

  if (files.length === 1) {
    if (added > 0 && deleted === 0) return `Add ${mainFile} implementation`;
    if (deleted > 0 && added === 0) return `Remove ${mainFile}`;
    return `Update ${mainFile}`;
  }

  return `Update ${files.length} files`;
}

function calculateQualityScore(message) {
  let score = 100;
  const firstLine = message.split('\n')[0];

  if (firstLine.length > 72) score -= 15;
  if (firstLine.length < 10) score -= 20;
  if (!/^[A-Z]/.test(firstLine)) score -= 10;
  if (firstLine.endsWith('.')) score -= 5;

  const badWords = ['added', 'updated', 'fixed', 'removed'];
  if (badWords.some(word => firstLine.toLowerCase().includes(word))) score -= 15;

  return Math.max(0, Math.min(100, score));
}

function generateSuggestions(message, score) {
  const suggestions = [];
  const firstLine = message.split('\n')[0];

  if (firstLine.length > 72) {
    suggestions.push('Consider shortening to 72 characters or less');
  }
  if (!/^[A-Z]/.test(firstLine)) {
    suggestions.push('Start with a capital letter');
  }
  if (firstLine.endsWith('.')) {
    suggestions.push('Remove the period at the end');
  }

  if (score === 100) {
    suggestions.push('Perfect commit message! 🎉');
  }

  return suggestions;
}

function getQualityColor(score) {
  if (score >= 90) return chalk.green.bold(score);
  if (score >= 75) return chalk.yellow.bold(score);
  return chalk.red.bold(score);
}

program.parse();
