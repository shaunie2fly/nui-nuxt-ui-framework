#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

// Version management script
class VersionManager {
  constructor() {
    this.packageJsonPath = path.join(__dirname, 'package.json')
    this.packageJson = JSON.parse(fs.readFileSync(this.packageJsonPath, 'utf8'))
  }

  bumpVersion(type = 'patch', preRelease = false) {
    const currentVersion = this.packageJson.version
    const [major, minor, patch] = currentVersion.split('.').map(Number)

    let newVersion
    switch (type) {
    case 'major':
      newVersion = `${major + 1}.0.0`
      break
    case 'minor':
      newVersion = `${major}.${minor + 1}.0`
      break
    case 'patch':
      newVersion = `${major}.${minor}.${patch + 1}`
      break
    default:
      throw new Error(`Invalid version type: ${type}`)
    }

    if (preRelease) {
      newVersion = `${newVersion}-beta.0`
    }

    return newVersion
  }

  updatePackageJson(newVersion) {
    this.packageJson.version = newVersion
    fs.writeFileSync(this.packageJsonPath, `${JSON.stringify(this.packageJson, null, 2)}\n`)
    return newVersion
  }

  updateChangelog(newVersion) {
    const changelogPath = path.join(__dirname, 'CHANGELOG.md')
    let changelog = fs.readFileSync(changelogPath, 'utf8')

    const date = new Date().toISOString().split('T')[0]
    const newEntry = `## [${newVersion}] - ${date}\n\n### Added\n- (New features...)\n\n### Changed\n- (Changes...)\n\n### Fixed\n- (Bug fixes...)\n\n`

    if (changelog.includes('## [Unreleased]')) {
      changelog = changelog.replace(
        '## [Unreleased]',
        `## [Unreleased]\n\n${newEntry}`
      )
    } else {
      changelog = `${newEntry}\n${changelog}`
    }

    fs.writeFileSync(changelogPath, changelog)
    return newVersion
  }

  gitCommit(newVersion) {
    execSync('git add package.json CHANGELOG.md', { stdio: 'inherit' })
    execSync(`git commit -m "chore: release version ${newVersion}"`, { stdio: 'inherit' })
    execSync(`git tag v${newVersion}`, { stdio: 'inherit' })
    return newVersion
  }

  gitPush() {
    execSync('git push', { stdio: 'inherit' })
    execSync('git push --tags', { stdio: 'inherit' })
  }
}

// CLI interface
if (require.main === module) {
  const args = process.argv.slice(2)
  const type = args[0] || 'patch'
  const preRelease = args.includes('--pre-release')

  if (!['major', 'minor', 'patch'].includes(type)) {
    console.error('Usage: node version.js [major|minor|patch] [--pre-release]')
    process.exit(1)
  }

  const versionManager = new VersionManager()

  try {
    const newVersion = versionManager.bumpVersion(type, preRelease)
    console.log(`Bumping version: ${versionManager.packageJson.version} -> ${newVersion}`)

    versionManager.updatePackageJson(newVersion)
    versionManager.updateChangelog(newVersion)

    console.log('Committing changes...')
    versionManager.gitCommit(newVersion)

    console.log(`Successfully created release v${newVersion}`)
    console.log('Run `git push && git push --tags` to publish to remote')
  } catch (error) {
    console.error('Error:', error.message)
    process.exit(1)
  }
}

module.exports = VersionManager
