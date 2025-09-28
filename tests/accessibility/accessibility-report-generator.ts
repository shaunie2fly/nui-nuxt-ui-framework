import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'

interface AccessibilityIssue {
  type: 'error' | 'warning' | 'info'
  category: string
  description: string
  element?: string
  impact: 'critical' | 'serious' | 'moderate' | 'minor'
  recommendation: string
}

interface AccessibilityReport {
  date: string
  url: string
  issues: AccessibilityIssue[]
  summary: {
    totalIssues: number
    criticalIssues: number
    seriousIssues: number
    moderateIssues: number
    minorIssues: number
  }
}

export class AccessibilityReportGenerator {
  private issues: AccessibilityIssue[] = []

  addIssue(issue: AccessibilityIssue) {
    this.issues.push(issue)
  }

  generateReport(url: string): AccessibilityReport {
    const summary = {
      totalIssues: this.issues.length,
      criticalIssues: this.issues.filter(i => i.impact === 'critical').length,
      seriousIssues: this.issues.filter(i => i.impact === 'serious').length,
      moderateIssues: this.issues.filter(i => i.impact === 'moderate').length,
      minorIssues: this.issues.filter(i => i.impact === 'minor').length
    }

    return {
      date: new Date().toISOString(),
      url,
      issues: this.issues,
      summary
    }
  }

  saveReport(report: AccessibilityReport) {
    const reportsDir = join(process.cwd(), 'test-results', 'accessibility')
    if (!existsSync(reportsDir)) {
      mkdirSync(reportsDir, { recursive: true })
    }

    const filename = `accessibility-report-${Date.now()}.json`
    const filepath = join(reportsDir, filename)

    writeFileSync(filepath, JSON.stringify(report, null, 2))

    // Generate HTML report
    const htmlReport = this.generateHTMLReport(report)
    const htmlFilename = `accessibility-report-${Date.now()}.html`
    const htmlFilepath = join(reportsDir, htmlFilename)

    writeFileSync(htmlFilepath, htmlReport)

    console.log(`Accessibility report saved to: ${filepath}`)
    console.log(`HTML report saved to: ${htmlFilepath}`)

    return { jsonPath: filepath, htmlPath: htmlFilepath }
  }

  private generateHTMLReport(report: AccessibilityReport): string {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Accessibility Report - ${report.url}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .header {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .summary {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }
        .summary-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .summary-card h3 {
            margin: 0 0 10px 0;
            font-size: 2em;
        }
        .critical { border-left: 4px solid #dc2626; }
        .serious { border-left: 4px solid #ea580c; }
        .moderate { border-left: 4px solid #ca8a04; }
        .minor { border-left: 4px solid #65a30d; }
        .issue {
            background: white;
            margin-bottom: 10px;
            padding: 15px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .issue-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }
        .issue-type {
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 0.8em;
            font-weight: bold;
            text-transform: uppercase;
        }
        .error { background-color: #fee2e2; color: #dc2626; }
        .warning { background-color: #fed7aa; color: #ea580c; }
        .info { background-color: #dbeafe; color: #2563eb; }
        .issue-category {
            font-weight: bold;
            color: #666;
        }
        .issue-description {
            margin-bottom: 10px;
        }
        .issue-recommendation {
            background-color: #f3f4f6;
            padding: 10px;
            border-radius: 4px;
            border-left: 3px solid #3b82f6;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Accessibility Report</h1>
        <p><strong>URL:</strong> ${report.url}</p>
        <p><strong>Date:</strong> ${new Date(report.date).toLocaleString()}</p>

        <div class="summary">
            <div class="summary-card critical">
                <h3>${report.summary.criticalIssues}</h3>
                <p>Critical Issues</p>
            </div>
            <div class="summary-card serious">
                <h3>${report.summary.seriousIssues}</h3>
                <p>Serious Issues</p>
            </div>
            <div class="summary-card moderate">
                <h3>${report.summary.moderateIssues}</h3>
                <p>Moderate Issues</p>
            </div>
            <div class="summary-card minor">
                <h3>${report.summary.minorIssues}</h3>
                <p>Minor Issues</p>
            </div>
            <div class="summary-card">
                <h3>${report.summary.totalIssues}</h3>
                <p>Total Issues</p>
            </div>
        </div>
    </div>

    <div class="issues">
        <h2>Issues Found</h2>
        ${report.issues.map(issue => `
            <div class="issue">
                <div class="issue-header">
                    <span class="issue-type ${issue.type}">${issue.type}</span>
                    <span class="issue-category">${issue.category}</span>
                </div>
                <div class="issue-description">
                    <strong>Description:</strong> ${issue.description}
                    ${issue.element ? `<br><strong>Element:</strong> <code>${issue.element}</code>` : ''}
                    <br><strong>Impact:</strong> ${issue.impact}
                </div>
                <div class="issue-recommendation">
                    <strong>Recommendation:</strong> ${issue.recommendation}
                </div>
            </div>
        `).join('')}
    </div>
</body>
</html>
    `
  }
}

// Export singleton instance
export const accessibilityReportGenerator = new AccessibilityReportGenerator()
