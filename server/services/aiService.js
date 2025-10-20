const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'demo-key'
});

class AIService {
  /**
   * Generate a commit message based on git diff
   * @param {string} diff - The git diff output
   * @param {object} options - Additional options (style, length, etc.)
   * @returns {Promise<object>} Generated commit message and metadata
   */
  async generateCommitMessage(diff, options = {}) {
    const { style = 'conventional', length = 'medium' } = options;

    // For demo purposes without API key, use a rule-based generator
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'demo-key') {
      return this.generateDemoCommit(diff, style);
    }

    try {
      const prompt = this.buildPrompt(diff, style, length);

      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert at writing clear, concise git commit messages following best practices.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 200
      });

      const message = response.choices[0].message.content.trim();
      const qualityScore = this.calculateQualityScore(message);

      return {
        message,
        qualityScore,
        suggestions: this.generateSuggestions(message, qualityScore)
      };
    } catch (error) {
      console.error('AI Service Error:', error.message);
      // Fallback to demo generator
      return this.generateDemoCommit(diff, style);
    }
  }

  buildPrompt(diff, style, length) {
    return `Based on the following git diff, generate a ${style} commit message.

Git Diff:
\`\`\`
${diff.substring(0, 2000)} ${diff.length > 2000 ? '...(truncated)' : ''}
\`\`\`

Requirements:
- Follow ${style} commit convention
- Be ${length} in length
- Focus on the "why" not just the "what"
- Use imperative mood (e.g., "Add feature" not "Added feature")
- Be specific but concise

Generate only the commit message, no explanations.`;
  }

  /**
   * Demo commit generator (works without API key)
   */
  generateDemoCommit(diff, style) {
    const analysis = this.analyzeDiff(diff);
    let message = '';

    if (style === 'conventional') {
      const type = this.detectCommitType(diff, analysis);
      const scope = analysis.mainFile ? `(${analysis.mainFile})` : '';
      message = `${type}${scope}: ${analysis.description}`;

      if (analysis.details.length > 0) {
        message += '\n\n' + analysis.details.join('\n');
      }
    } else {
      message = analysis.description;
    }

    const qualityScore = this.calculateQualityScore(message);

    return {
      message,
      qualityScore,
      suggestions: this.generateSuggestions(message, qualityScore)
    };
  }

  analyzeDiff(diff) {
    const lines = diff.split('\n');
    const filesChanged = [];
    let addedLines = 0;
    let deletedLines = 0;
    const changes = [];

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

    // Try to infer what was changed
    const description = this.inferDescription(filesChanged, addedLines, deletedLines, diff);
    const details = this.inferDetails(diff, filesChanged);

    return {
      filesChanged,
      addedLines,
      deletedLines,
      mainFile: filesChanged[0] ? filesChanged[0].split('/').pop() : null,
      description,
      details
    };
  }

  detectCommitType(diff, analysis) {
    const diffLower = diff.toLowerCase();

    if (diffLower.includes('fix') || diffLower.includes('bug')) return 'fix';
    if (analysis.filesChanged.some(f => f.includes('test'))) return 'test';
    if (analysis.filesChanged.some(f => f.includes('.md') || f.includes('doc'))) return 'docs';
    if (diffLower.includes('refactor')) return 'refactor';
    if (diffLower.includes('style') || diffLower.includes('format')) return 'style';
    if (analysis.addedLines > analysis.deletedLines * 2) return 'feat';
    if (analysis.deletedLines > analysis.addedLines * 2) return 'refactor';

    return 'chore';
  }

  inferDescription(files, added, deleted, diff) {
    if (files.length === 0) return 'Update project files';

    const mainFile = files[0].split('/').pop().replace(/\.[^/.]+$/, '');

    if (files.length === 1) {
      if (added > 0 && deleted === 0) return `Add ${mainFile} implementation`;
      if (deleted > 0 && added === 0) return `Remove ${mainFile}`;
      return `Update ${mainFile}`;
    }

    if (files.length > 5) return `Update ${files.length} files`;

    const fileTypes = this.getFileTypes(files);
    return `Update ${fileTypes}`;
  }

  inferDetails(diff, files) {
    const details = [];

    if (files.length > 1) {
      details.push(`- Modified ${files.length} files`);
    }

    return details;
  }

  getFileTypes(files) {
    const extensions = files.map(f => {
      const parts = f.split('.');
      return parts.length > 1 ? parts[parts.length - 1] : 'file';
    });

    const unique = [...new Set(extensions)];
    return unique.join(', ') + ' files';
  }

  calculateQualityScore(message) {
    let score = 100;

    // Length checks
    const firstLine = message.split('\n')[0];
    if (firstLine.length > 72) score -= 15;
    if (firstLine.length < 10) score -= 20;

    // Starts with capital letter
    if (!/^[A-Z]/.test(firstLine)) score -= 10;

    // Ends with period (should not)
    if (firstLine.endsWith('.')) score -= 5;

    // Contains useful keywords
    const goodWords = ['add', 'update', 'fix', 'remove', 'implement', 'refactor'];
    if (!goodWords.some(word => firstLine.toLowerCase().includes(word))) score -= 10;

    // Imperative mood check (basic)
    const badWords = ['added', 'updated', 'fixed', 'removed'];
    if (badWords.some(word => firstLine.toLowerCase().includes(word))) score -= 15;

    return Math.max(0, Math.min(100, score));
  }

  generateSuggestions(message, score) {
    const suggestions = [];
    const firstLine = message.split('\n')[0];

    if (firstLine.length > 72) {
      suggestions.push('Consider shortening the first line to 72 characters or less');
    }

    if (!/^[A-Z]/.test(firstLine)) {
      suggestions.push('Start with a capital letter');
    }

    if (firstLine.endsWith('.')) {
      suggestions.push('Remove the period at the end');
    }

    const badWords = ['added', 'updated', 'fixed', 'removed'];
    if (badWords.some(word => firstLine.toLowerCase().includes(word))) {
      suggestions.push('Use imperative mood (e.g., "Add" not "Added")');
    }

    if (score === 100) {
      suggestions.push('Great commit message! 🎉');
    }

    return suggestions;
  }
}

module.exports = new AIService();
