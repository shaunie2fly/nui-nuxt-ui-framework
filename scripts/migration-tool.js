#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

class MigrationTool {
  constructor() {
    this.stats = {
      filesProcessed: 0,
      filesModified: 0,
      componentsMigrated: 0,
      errors: []
    }

    this.migrationRules = {
      // Bootstrap to Nuxt UI Framework
      bootstrap: {
        patterns: {
          'btn btn-primary': '<NuiButton variant="primary"',
          'btn btn-secondary': '<NuiButton variant="secondary"',
          'btn btn-success': '<NuiButton variant="success"',
          'btn btn-danger': '<NuiButton variant="error"',
          'btn btn-warning': '<NuiButton variant="warning"',
          'btn btn-info': '<NuiButton variant="info"',
          'btn btn-link': '<NuiButton variant="link"',
          card: '<NuiCard',
          'alert alert-info': '<NuiAlert variant="info"',
          'alert alert-success': '<NuiAlert variant="success"',
          'alert alert-warning': '<NuiAlert variant="warning"',
          'alert alert-danger': '<NuiAlert variant="error"',
          'form-control': '<NuiInput',
          dropdown: '<NuiDropdown',
          modal: '<NuiModal',
          'spinner-border': '<NuiSkeleton variant="circular"'
        },
        cssImports: [
          /bootstrap\/dist\/css\/bootstrap\.min\.css/g,
          /bootstrap\/dist\/js\/bootstrap\.min\.js/g
        ]
      },

      // Material UI to Nuxt UI Framework
      materialUI: {
        patterns: {
          '<Button': '<NuiButton',
          '<Card': '<NuiCard',
          '<CardContent': '<NuiCard',
          '<Alert': '<NuiAlert',
          '<TextField': '<NuiInput',
          '<Select': '<NuiSelect',
          '<Dialog': '<NuiModal',
          '<Skeleton': '<NuiSkeleton',
          '<Tabs': '<NuiTabs',
          'variant="contained"': 'variant="primary"',
          'variant="outlined"': 'variant="outline"'
        },
        imports: [
          /@mui\/material/g,
          /@emotion\/react/g,
          /@emotion\/styled/g
        ]
      },

      // Ant Design to Nuxt UI Framework
      antDesign: {
        patterns: {
          '<Button': '<NuiButton',
          '<Card': '<NuiCard',
          '<Alert': '<NuiAlert',
          '<Input': '<NuiInput',
          '<Select': '<NuiSelect',
          '<Modal': '<NuiModal',
          '<Tabs': '<NuiTabs',
          '<Table': '<NuiTable',
          'type="primary"': 'variant="primary"',
          'type="default"': 'variant="default"'
        },
        imports: [
          /antd/g
        ]
      },

      // Chakra UI to Nuxt UI Framework
      chakraUI: {
        patterns: {
          '<Button': '<NuiButton',
          '<Card': '<NuiCard',
          '<Alert': '<NuiAlert',
          '<Input': '<NuiInput',
          '<Select': '<NuiSelect',
          '<Modal': '<NuiModal',
          '<Tabs': '<NuiTabs',
          '<Skeleton': '<NuiSkeleton',
          'colorScheme="blue"': 'variant="primary"',
          'bg="white"': 'class="bg-white"'
        },
        imports: [
          /@chakra-ui\/react/g
        ]
      },

      // Element UI to Nuxt UI Framework
      elementUI: {
        patterns: {
          '<el-button': '<NuiButton',
          '<el-card': '<NuiCard',
          '<el-alert': '<NuiAlert',
          '<el-input': '<NuiInput',
          '<el-select': '<NuiSelect',
          '<el-dialog': '<NuiModal',
          '<el-tabs': '<NuiTabs',
          '<el-table': '<NuiTable',
          'type="primary"': 'variant="primary"'
        },
        imports: [
          /element-ui/g
        ]
      },

      // Vuetify to Nuxt UI Framework
      vuetify: {
        patterns: {
          '<v-btn': '<NuiButton',
          '<v-card': '<NuiCard',
          '<v-alert': '<NuiAlert',
          '<v-text-field': '<NuiInput',
          '<v-select': '<NuiSelect',
          '<v-dialog': '<NuiModal',
          '<v-tabs': '<NuiTabs',
          '<v-data-table': '<NuiTable',
          'color="primary"': 'variant="primary"'
        },
        imports: [
          /vuetify/g
        ]
      }
    }
  }

  detectFramework(filePath, content) {
    const detectionRules = {
      bootstrap: content.includes('bootstrap') || content.includes('btn btn-'),
      materialUI: content.includes('@mui/material') || content.includes('Material-UI'),
      antDesign: content.includes('antd') || content.includes('antd'),
      chakraUI: content.includes('@chakra-ui/react'),
      elementUI: content.includes('element-ui') || content.includes('el-'),
      vuetify: content.includes('vuetify') || content.includes('v-')
    }

    for (const [framework, isDetected] of Object.entries(detectionRules)) {
      if (isDetected) {
        return framework
      }
    }

    return null
  }

  migrateFile(filePath) {
    try {
      let content = fs.readFileSync(filePath, 'utf8')
      const originalContent = content

      // Detect framework
      const framework = this.detectFramework(filePath, content)
      if (!framework) {
        return false
      }

      const rules = this.migrationRules[framework]
      let hasChanges = false

      // Apply component pattern migrations
      for (const [pattern, replacement] of Object.entries(rules.patterns)) {
        const regex = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')
        if (regex.test(content)) {
          content = content.replace(regex, replacement)
          hasChanges = true
          this.stats.componentsMigrated++
        }
      }

      // Remove old imports
      if (rules.imports) {
        for (const importPattern of rules.imports) {
          if (importPattern.test(content)) {
            content = content.replace(importPattern, '@nuxt/ui-framework')
            hasChanges = true
          }
        }
      }

      // Remove old CSS imports
      if (rules.cssImports) {
        for (const cssPattern of rules.cssImports) {
          if (cssPattern.test(content)) {
            content = content.replace(cssPattern, '')
            hasChanges = true
          }
        }
      }

      // Add Nuxt UI Framework imports if changes were made
      if (hasChanges) {
        if (!content.includes('@nuxt/ui-framework')) {
          // Add import at the top
          content = content.replace(
            /^(import\s+.+)$/m,
            '$1\nimport { NuiButton, NuiCard, NuiAlert, NuiInput, NuiSelect, NuiModal, NuiTabs, NuiSkeleton } from \'@nuxt/ui-framework\''
          )
        }

        // Write changes back
        fs.writeFileSync(filePath, content)
        this.stats.filesModified++
        return true
      }

      return false
    } catch (error) {
      this.stats.errors.push({
        file: filePath,
        error: error.message
      })
      return false
    }
  }

  processDirectory(dirPath) {
    const files = this.getFiles(dirPath)

    for (const file of files) {
      this.stats.filesProcessed++

      if (this.shouldProcessFile(file)) {
        const wasModified = this.migrateFile(file)
        if (wasModified) {
          console.log(`✅ Migrated: ${file}`)
        }
      }
    }
  }

  getFiles(dirPath, files = []) {
    const items = fs.readdirSync(dirPath, { withFileTypes: true })

    for (const item of items) {
      const fullPath = path.join(dirPath, item.name)

      if (item.isDirectory()) {
        if (!this.shouldIgnoreDirectory(item.name)) {
          this.getFiles(fullPath, files)
        }
      } else {
        files.push(fullPath)
      }
    }

    return files
  }

  shouldProcessFile(filePath) {
    const ext = path.extname(filePath)
    const processableExtensions = ['.vue', '.jsx', '.tsx', '.js', '.ts']
    return processableExtensions.includes(ext)
  }

  shouldIgnoreDirectory(dirName) {
    const ignoreDirs = ['node_modules', '.git', 'dist', 'build', 'out']
    return ignoreDirs.includes(dirName)
  }

  generateReport() {
    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        filesProcessed: this.stats.filesProcessed,
        filesModified: this.stats.filesModified,
        componentsMigrated: this.stats.componentsMigrated,
        errors: this.stats.errors.length
      },
      errors: this.stats.errors,
      recommendations: this.generateRecommendations()
    }

    // Save JSON report
    fs.writeFileSync('migration-report.json', JSON.stringify(report, null, 2))

    // Generate markdown report
    const markdownReport = this.generateMarkdownReport(report)
    fs.writeFileSync('migration-report.md', markdownReport)

    return report
  }

  generateMarkdownReport(report) {
    let md = '# Migration Report\n\n'
    md += `Generated: ${report.timestamp}\n\n`

    md += '## Summary\n\n'
    md += `- **Files Processed**: ${report.summary.filesProcessed}\n`
    md += `- **Files Modified**: ${report.summary.filesModified}\n`
    md += `- **Components Migrated**: ${report.summary.componentsMigrated}\n`
    md += `- **Errors**: ${report.summary.errors}\n\n`

    if (report.errors.length > 0) {
      md += '## Errors\n\n'
      for (const error of report.errors) {
        md += `- **${error.file}**: ${error.error}\n`
      }
      md += '\n'
    }

    md += '## Recommendations\n\n'
    for (const rec of report.recommendations) {
      md += `- ${rec}\n`
    }

    return md
  }

  generateRecommendations() {
    const recommendations = []

    if (this.stats.filesModified > 0) {
      recommendations.push('Review all modified files to ensure migration accuracy')
    }

    if (this.stats.errors.length > 0) {
      recommendations.push('Fix all migration errors before proceeding')
    }

    if (this.stats.componentsMigrated > 10) {
      recommendations.push('Consider running tests to verify functionality')
    }

    recommendations.push('Update package.json to include @nuxt/ui-framework')
    recommendations.push('Remove old UI framework dependencies')
    recommendations.push('Update build configuration if necessary')

    return recommendations
  }

  installNuxtUIFramework() {
    try {
      console.log('Installing @nuxt/ui-framework...')
      execSync('npm install @nuxt/ui-framework', { stdio: 'inherit' })
      console.log('✅ @nuxt/ui-framework installed successfully')
    } catch (error) {
      console.error('❌ Failed to install @nuxt/ui-framework:', error.message)
      this.stats.errors.push({
        file: 'package.json',
        error: `Failed to install @nuxt/ui-framework: ${error.message}`
      })
    }
  }

  run(targetPath) {
    console.log('🚀 Starting migration to Nuxt UI Framework...')
    console.log(`📁 Target: ${targetPath}\n`)

    // Process files
    this.processDirectory(targetPath)

    // Generate report
    const report = this.generateReport()

    // Install Nuxt UI Framework
    this.installNuxtUIFramework()

    // Display results
    console.log('\n📊 Migration Summary:')
    console.log(`   Files processed: ${report.summary.filesProcessed}`)
    console.log(`   Files modified: ${report.summary.filesModified}`)
    console.log(`   Components migrated: ${report.summary.componentsMigrated}`)
    console.log(`   Errors: ${report.summary.errors}`)

    if (report.summary.errors > 0) {
      console.log('\n❌ Migration completed with errors')
      console.log('   Check migration-report.json for details')
    } else {
      console.log('\n✅ Migration completed successfully')
    }

    console.log('\n📋 Next Steps:')
    console.log('   1. Review modified files')
    console.log('   2. Run tests to verify functionality')
    console.log('   3. Update application configuration')
    console.log('   4. Remove old UI framework dependencies')
    console.log('   5. Test thoroughly before deployment')

    return report
  }
}

// CLI interface
if (require.main === module) {
  const targetPath = process.argv[2] || process.cwd()

  if (!fs.existsSync(targetPath)) {
    console.error(`Error: Directory "${targetPath}" does not exist`)
    process.exit(1)
  }

  const migrationTool = new MigrationTool()
  migrationTool.run(targetPath)
}

module.exports = MigrationTool
