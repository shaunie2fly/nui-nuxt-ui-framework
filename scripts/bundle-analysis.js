#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

class BundleAnalyzer {
  constructor() {
    this.distPath = path.join(__dirname, '..', 'dist')
    this.report = {
      timestamp: new Date().toISOString(),
      bundles: {},
      totalSize: 0,
      warnings: [],
      suggestions: []
    }
  }

  analyze() {
    this.ensureDistExists()
    this.analyzeMainBundle()
    this.analyzeComponentBundles()
    this.analyzeCssBundle()
    this.generateReport()
    this.checkSizeLimits()
    this.generateSuggestions()

    return this.report
  }

  ensureDistExists() {
    if (!fs.existsSync(this.distPath)) {
      throw new Error('Dist directory does not exist. Run npm run build:lib first.')
    }
  }

  analyzeMainBundle() {
    const mainBundle = path.join(this.distPath, 'index.mjs')
    if (fs.existsSync(mainBundle)) {
      const stats = fs.statSync(mainBundle)
      this.report.bundles.main = {
        path: mainBundle,
        size: stats.size,
        sizeFormatted: this.formatBytes(stats.size),
        type: 'ES Module'
      }
      this.report.totalSize += stats.size
    }
  }

  analyzeComponentBundles() {
    const componentsPath = path.join(this.distPath, 'components')
    if (fs.existsSync(componentsPath)) {
      this.report.bundles.components = {}

      const getComponentFiles = (dir) => {
        const files = []
        const items = fs.readdirSync(dir, { withFileTypes: true })

        for (const item of items) {
          const fullPath = path.join(dir, item.name)
          if (item.isDirectory()) {
            files.push(...getComponentFiles(fullPath))
          } else if (item.name.endsWith('.mjs')) {
            files.push(fullPath)
          }
        }
        return files
      }

      const componentFiles = getComponentFiles(componentsPath)

      for (const file of componentFiles) {
        const stats = fs.statSync(file)
        const relativePath = path.relative(this.distPath, file)
        this.report.bundles.components[relativePath] = {
          path: file,
          size: stats.size,
          sizeFormatted: this.formatBytes(stats.size),
          type: 'Component'
        }
        this.report.totalSize += stats.size
      }
    }
  }

  analyzeCssBundle() {
    const cssBundle = path.join(this.distPath, 'style.css')
    if (fs.existsSync(cssBundle)) {
      const stats = fs.statSync(cssBundle)
      this.report.bundles.css = {
        path: cssBundle,
        size: stats.size,
        sizeFormatted: this.formatBytes(stats.size),
        type: 'CSS'
      }
      this.report.totalSize += stats.size
    }
  }

  checkSizeLimits() {
    const limits = {
      main: 200 * 1024, // 200KB
      css: 50 * 1024,   // 50KB
      component: 20 * 1024 // 20KB per component
    }

    // Check main bundle
    if (this.report.bundles.main && this.report.bundles.main.size > limits.main) {
      this.report.warnings.push({
        type: 'size',
        message: `Main bundle is too large: ${this.report.bundles.main.sizeFormatted} (limit: ${this.formatBytes(limits.main)})`,
        severity: 'high'
      })
    }

    // Check CSS bundle
    if (this.report.bundles.css && this.report.bundles.css.size > limits.css) {
      this.report.warnings.push({
        type: 'size',
        message: `CSS bundle is too large: ${this.report.bundles.css.sizeFormatted} (limit: ${this.formatBytes(limits.css)})`,
        severity: 'medium'
      })
    }

    // Check component bundles
    if (this.report.bundles.components) {
      for (const [name, bundle] of Object.entries(this.report.bundles.components)) {
        if (bundle.size > limits.component) {
          this.report.warnings.push({
            type: 'size',
            message: `Component bundle ${name} is too large: ${bundle.sizeFormatted} (limit: ${this.formatBytes(limits.component)})`,
            severity: 'low'
          })
        }
      }
    }
  }

  generateSuggestions() {
    // Analyze bundle composition
    if (this.report.bundles.main && this.report.bundles.main.size > 150 * 1024) {
      this.report.suggestions.push({
        type: 'optimization',
        message: 'Consider code splitting for large dependencies',
        priority: 'high'
      })
    }

    if (this.report.bundles.css && this.report.bundles.css.size > 30 * 1024) {
      this.report.suggestions.push({
        type: 'optimization',
        message: 'Consider purging unused CSS or using CSS modules',
        priority: 'medium'
      })
    }

    // Check for tree-shaking opportunities
    const componentCount = Object.keys(this.report.bundles.components || {}).length
    if (componentCount > 20) {
      this.report.suggestions.push({
        type: 'structure',
        message: 'Consider grouping related components into sub-packages',
        priority: 'low'
      })
    }
  }

  generateReport() {
    const reportPath = path.join(this.distPath, 'bundle-analysis.json')
    fs.writeFileSync(reportPath, JSON.stringify(this.report, null, 2))

    // Generate markdown report
    const markdownReport = this.generateMarkdownReport()
    const markdownPath = path.join(this.distPath, 'bundle-analysis.md')
    fs.writeFileSync(markdownPath, markdownReport)
  }

  generateMarkdownReport() {
    let report = '# Bundle Analysis Report\n\n'
    report += `Generated: ${this.report.timestamp}\n\n`

    // Summary
    report += '## Summary\n\n'
    report += `- **Total Bundle Size**: ${this.formatBytes(this.report.totalSize)}\n`
    report += `- **Number of Bundles**: ${Object.keys(this.report.bundles).length}\n`
    report += `- **Warnings**: ${this.report.warnings.length}\n`
    report += `- **Suggestions**: ${this.report.suggestions.length}\n\n`

    // Bundle details
    report += '## Bundle Details\n\n'

    for (const [name, bundle] of Object.entries(this.report.bundles)) {
      if (typeof bundle === 'object' && bundle.type === 'Component') {
        continue
      }
      report += `### ${name.charAt(0).toUpperCase() + name.slice(1)} Bundle\n`
      report += `- **Size**: ${bundle.sizeFormatted}\n`
      report += `- **Type**: ${bundle.type}\n\n`
    }

    // Component bundles
    if (this.report.bundles.components) {
      report += '### Component Bundles\n\n'
      for (const [name, bundle] of Object.entries(this.report.bundles.components)) {
        report += `- **${name}**: ${bundle.sizeFormatted}\n`
      }
      report += '\n'
    }

    // Warnings
    if (this.report.warnings.length > 0) {
      report += '## Warnings\n\n'
      for (const warning of this.report.warnings) {
        const severity = warning.severity.toUpperCase()
        report += `- **${severity}**: ${warning.message}\n`
      }
      report += '\n'
    }

    // Suggestions
    if (this.report.suggestions.length > 0) {
      report += '## Optimization Suggestions\n\n'
      for (const suggestion of this.report.suggestions) {
        const priority = suggestion.priority.toUpperCase()
        report += `- **${priority}**: ${suggestion.message}\n`
      }
      report += '\n'
    }

    return report
  }

  formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
  }
}

// CLI interface
if (require.main === module) {
  try {
    const analyzer = new BundleAnalyzer()
    const report = analyzer.analyze()

    console.log('Bundle Analysis Complete!')
    console.log(`Total bundle size: ${analyzer.formatBytes(report.totalSize)}`)
    console.log(`Warnings: ${report.warnings.length}`)
    console.log(`Suggestions: ${report.suggestions.length}`)
    console.log('\nDetailed report saved to dist/bundle-analysis.md')

    if (report.warnings.length > 0) {
      console.log('\nWarnings:')
      report.warnings.forEach(warning => {
        console.log(`- ${warning.severity.toUpperCase()}: ${warning.message}`)
      })
    }

    process.exit(0)
  } catch (error) {
    console.error('Bundle analysis failed:', error.message)
    process.exit(1)
  }
}

module.exports = BundleAnalyzer
