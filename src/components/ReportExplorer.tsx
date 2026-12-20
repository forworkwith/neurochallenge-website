import { useState } from 'react'
import { Activity, ArrowRight, ExternalLink, Eye, FileText, Layers3 } from 'lucide-react'
import './ReportExplorer.css'

const reports = [
  {
    id: 'eeg', number: '01', type: 'EEG ASSESSMENT', title: 'EEG assessment report',
    description: 'An individual EEG session report with assessment context, score summaries, attention stability, meditation depth, time-series charts, emotion distribution, valence–arousal coupling and analytical notes.',
    src: '/reports/eeg-assessment-report.html',
    metrics: [['Attention', '57.395'], ['Meditation', '45.684'], ['Valence', '66.132'], ['Arousal', '40.921']],
    highlights: ['EEG score summary', 'Attention & meditation trends', 'Emotion distribution', 'Interpretive session notes'],
  },
  {
    id: 'combined', number: '02', type: 'COMBINED EEG + EYE TRACKING', title: 'Combined session report',
    description: 'A combined report example showing EEG-derived indicators alongside visual-attention outputs, including a gaze-path animation, visual attention map and written interpretation. The combined format does not, by itself, establish synchronized capture.',
    src: '/reports/combined-eeg-et-report.html',
    metrics: [['Attention', '57.83'], ['Valence', '57.13'], ['Arousal', '46.52'], ['Meditation', '35.52']],
    highlights: ['EEG-derived indicators', 'Gaze-path animation', 'Visual attention map', 'Interpretation & limitations'],
  },
  {
    id: 'visual', number: '03', type: 'VISUAL COMBINED ANALYSIS', title: 'Visual combined report',
    description: 'A second combined report example with its own session narrative, focus and emotional indicators, gaze-path animation, visual attention map and viewing-trajectory analysis. The report format should not be read as confirmation of synchronized EEG and gaze recording.',
    src: '/reports/combined-eeg-et-visual-report.html',
    metrics: [['Focus', '54.17'], ['Calmness', '34.17'], ['Valence', '62.50'], ['Arousal', '43.50']],
    highlights: ['Session summary', 'Cognitive & emotional indicators', 'Gaze-path animation', 'Heatmap & trajectory analysis'],
  },
] as const

function ReportIcon({ id }: { id: string }) {
  if (id === 'combined') return <Layers3 size={19} strokeWidth={1.8} />
  if (id === 'visual') return <Eye size={19} strokeWidth={1.8} />
  return <Activity size={19} strokeWidth={1.8} />
}

export default function ReportExplorer() {
  const [activeId, setActiveId] = useState('eeg')
  const active = reports.find((report) => report.id === activeId) ?? reports[0]

  return (
    <section className="section outputs-section" id="outputs">
      <div className="container">
        <div className="report-explorer-heading">
          <div>
            <span className="section-eyebrow">EXPLORE REAL OUTPUTS</span>
            <h2>See what a NeuroChallenge session can produce.</h2>
            <p>Browse original, session-specific report examples supplied for this product demo. Select a report to inspect its structure and outputs; open the full sample in a separate tab.</p>
          </div>
          <div className="report-explorer-proof"><span className="report-proof-dot" />Original sample reports · session-specific</div>
        </div>

        <div className="report-explorer">
          <aside className="report-selector" aria-label="Choose a sample report">
            <div className="report-selector-heading"><span>REPORT LIBRARY</span><span>03 SAMPLES</span></div>
            {reports.map((report) => (
              <button
                className={'report-choice' + (activeId === report.id ? ' is-active' : '')}
                key={report.id}
                type="button"
                aria-pressed={activeId === report.id}
                onClick={() => setActiveId(report.id)}
              >
                <span className="report-choice-icon"><ReportIcon id={report.id} /></span>
                <span className="report-choice-copy">
                  <span className="report-choice-number">{report.number} / {report.type}</span>
                  <strong>{report.title}</strong>
                  <span className="report-choice-action">{activeId === report.id ? 'Currently selected' : 'View this report'} <ArrowRight size={13} /></span>
                </span>
              </button>
            ))}
            <div className="report-selector-foot"><FileText size={16} /><span>HTML reports · Original source</span></div>
          </aside>

          <div className="report-viewer">
            <div className="report-viewer-toolbar">
              <div className="report-viewer-title">
                <span className="report-viewer-status" />
                <div><span>INTERACTIVE REPORT PREVIEW</span><strong>{active.title}</strong></div>
              </div>
              <a className="report-open-link" href={active.src} target="_blank" rel="noreferrer">Open full report <ExternalLink size={15} /></a>
            </div>
            <div className="report-iframe-wrap">
              <iframe key={active.id} src={active.src} title={active.title + ' — original NeuroChallenge sample'} loading="lazy" referrerPolicy="no-referrer" />
            </div>
            <div className="report-viewer-meta">
              <span><FileText size={14} /> Original sample HTML</span>
              <span><span className="report-proof-dot" /> Source content preserved</span>
            </div>
          </div>
        </div>

        <div className="report-detail-panel" aria-live="polite">
          <div className="report-detail-copy">
            <span className="report-detail-kicker">{active.type}</span>
            <h3>{active.title}</h3>
            <p>{active.description}</p>
            <div className="report-highlight-list">
              {active.highlights.map((item) => <span key={item}><i />{item}</span>)}
            </div>
          </div>
          <div className="report-metrics-panel">
            <span className="report-metrics-label">VALUES SHOWN IN THIS SAMPLE</span>
            <div className="report-metrics-grid">
              {active.metrics.map(([label, value]) => (
                <div className="report-metric" key={label}><span>{label}</span><strong>{value}</strong></div>
              ))}
            </div>
          </div>
        </div>

        <div className="report-explorer-footer">
          <p>Values are reproduced from the selected individual session report. They are session-specific examples—not population benchmarks, clinical measurements or evidence of purchase intent. A combined report format does not confirm synchronized recording. Interpretations depend on the study context and the limitations described in each report.</p>
          <a href="#contact">Discuss your research setup <ArrowRight size={15} /></a>
        </div>
      </div>
    </section>
  )
}
