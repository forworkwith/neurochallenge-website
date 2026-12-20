import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const read = (path) => readFileSync(resolve(root, path), 'utf8')

const app = read('src/App.tsx')
const reportExplorer = read('src/components/ReportExplorer.tsx')
const reportHtml = read('public/reports/eeg-assessment-report.html')

const source = `${app}\n${reportExplorer}`
const ids = new Set([...source.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]))
const anchors = [...source.matchAll(/href="#([^"]+)"/g)].map((match) => match[1])

for (const anchor of anchors) {
  assert.ok(ids.has(anchor), `Missing in-page target: #${anchor}`)
}

const publicFiles = [...source.matchAll(/(?:src|href)=(["'])(\/(?:assets|reports)\/[^"'\s]+)\1/g)]
  .map((match) => match[2])

for (const publicPath of publicFiles) {
  assert.ok(existsSync(resolve(root, `public${publicPath}`)), `Missing public asset: ${publicPath}`)
}

for (const report of [
  'public/reports/eeg-assessment-report.html',
  'public/reports/combined-eeg-et-report.html',
  'public/reports/combined-eeg-et-visual-report.html',
]) {
  assert.ok(existsSync(resolve(root, report)), `Missing sample report: ${report}`)
}

for (const [directory, count] of [
  ['public/report-parts/combined-eeg-et', 10],
  ['public/report-parts/combined-eeg-et-visual', 45],
]) {
  const files = readdirSync(resolve(root, directory))
  assert.equal(files.length, count, `Unexpected report segment count in ${directory}`)
  for (let index = 0; index < count; index += 1) {
    const expected = `part-${String(index).padStart(3, '0')}.txt`
    assert.ok(files.includes(expected), `Missing report segment: ${directory}/${expected}`)
  }
}

assert.ok(!reportHtml.includes('194.5.188.119'), 'Public EEG report still contains the external raw-data host')
assert.ok(!reportHtml.includes('Download Raw EEG data'), 'Public EEG report still exposes a raw EEG download link')
assert.ok(app.includes('VITE_FORMSPREE_ENDPOINT'), 'Demo form endpoint configuration is missing')
assert.ok(app.includes('body: formData'), 'Demo form should submit FormData to Formspree')
assert.ok(reportExplorer.includes('aria-pressed={activeId === report.id}'), 'Report selector buttons need selected-state semantics')
assert.ok(reportExplorer.includes('title={active.title'), 'Report preview iframe needs a descriptive title')

console.log(`QA smoke checks passed: ${anchors.length} in-page links, ${publicFiles.length} public asset references, 3 report wrappers, and 55 report segments.`)
