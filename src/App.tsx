import { useState, type FormEvent } from 'react'
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Eye,
  Menu,
  Monitor,
  X,
} from 'lucide-react'
import './App.css'
import ReportExplorer from './components/ReportExplorer'

const capabilities = [
  {
    icon: Activity,
    number: '01',
    title: 'EEG-based indicators',
    description:
      'Explore brain-signal indicators from the supported EEG setup as part of a structured research session.',
    detail: 'Supported single-channel EEG setup',
  },
  {
    icon: Eye,
    number: '02',
    title: 'Webcam eye tracking',
    description:
      'Capture visual attention through webcam-based gaze tracking, with a calibration step before the study.',
    detail: 'Webcam capture with calibration',
  },
  {
    icon: BrainCircuit,
    number: '03',
    title: 'AI-assisted reporting',
    description:
      'Turn session outputs into reports that help research teams review findings and communicate results.',
    detail: 'Visual outputs, playback and CSV export',
  },
]

const steps = [
  {
    number: '01',
    title: 'Set up your study',
    description:
      'Define the research task and prepare the participant and supported recording setup.',
  },
  {
    number: '02',
    title: 'Collect participant data',
    description:
      'Run the session using the supported EEG setup and calibrated webcam gaze capture.',
  },
  {
    number: '03',
    title: 'Review the results',
    description:
      'Explore visual trajectories, heatmaps, session playback, CSV data and AI-assisted reports.',
  },
]

const applications = [
  {
    title: 'Neuromarketing',
    description:
      'Explore how people visually engage with packaging, advertising and product concepts.',
    tag: 'Priority application',
  },
  {
    title: 'Cognitive research',
    description:
      'Bring visual attention and EEG-derived indicators into structured research workflows.',
    tag: 'Research',
  },
  {
    title: 'Mindfulness & meditation',
    description:
      'Explore session-based cognitive and behavioral signals in guided practice studies.',
    tag: 'Exploration area',
  },
  {
    title: 'Human resources',
    description:
      'Explore research-led approaches to workplace attention and cognitive experiences.',
    tag: 'Exploration area',
  },
]

const faqs = [
  {
    question: 'What is NeuroChallenge?',
    answer:
      'NeuroChallenge is a cognitive and behavioral analytics platform designed to help teams collect, review and interpret research-session data.',
  },
  {
    question: 'Which recording methods are currently supported?',
    answer:
      'The current setup described for this website includes a supported single-channel EEG configuration and webcam-based gaze capture with calibration. Exact device compatibility should be confirmed for each project.',
  },
  {
    question: 'What outputs can a research team review?',
    answer:
      'Available session outputs include visual trajectories, heatmaps, playback, CSV export and AI-assisted analytical reports.',
  },
  {
    question: 'Is NeuroChallenge a clinical diagnostic tool?',
    answer:
      'This website presents NeuroChallenge as a research and analytics platform. It does not claim to diagnose medical or psychological conditions.',
  },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" aria-label="NeuroChallenge home" onClick={closeMenu}>
          <img src="/assets/neurochallenge-logo.webp" alt="NeuroChallenge — The brain is all" />
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#platform" onClick={closeMenu}>Platform</a>
          <a href="#workflow" onClick={closeMenu}>How it works</a>
          <a href="#applications" onClick={closeMenu}>Applications</a>
          <a href="#outputs" onClick={closeMenu}>Reports</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Request a demo <ArrowRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  )
}

function HeroVisual() {
  return (
    <div className="hero-product-visual">
      <div className="product-visual-frame">
        <div className="product-visual-topbar">
          <span className="product-window-mark" />
          <span>NEUROCHALLENGE · BRAIN CHALLENGE</span>
          <span className="product-live-tag">REAL PRODUCT SCREEN</span>
        </div>
        <img src="/assets/brain-challenge-dashboard.webp" alt="Original NeuroChallenge Brain Challenge dashboard showing attention and relaxation indicators, a raw EEG waveform, EEG frequency-band power and packaging stimuli." fetchPriority="high" />
      </div>
      <div className="product-visual-caption">
        <span><i /> Actual software interface</span>
        <span>EEG session · visual stimulus · signal view</span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-pattern" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="hero-kicker"><span /> COGNITIVE & BEHAVIORAL ANALYTICS</div>
          <h1>See what people look at. <em>Explore how they respond.</em></h1>
          <p className="hero-description">
            Bring webcam-based visual attention and EEG-derived indicators into a research workflow.
            Review session outputs through visualizations, playback, data exports and AI-assisted reports.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Request a demo <ArrowRight size={18} /></a>
            <a className="button button-ghost" href="#outputs">Explore sample outputs</a>
          </div>
          <div className="hero-proof">
            <span><CheckCircle2 size={16} /> EEG-based session indicators</span>
            <span><CheckCircle2 size={16} /> Webcam-based visual attention</span>
          </div>
        </div>
        <HeroVisual />
      </div>
      <div className="hero-bottom-line"><span /> <span /> <span /></div>
    </section>
  )
}

function IntroStrip() {
  return (
    <section className="intro-strip">
      <div className="container intro-strip-inner">
        <p>One platform for exploring</p>
        <div><Activity size={19} /><span>EEG-derived indicators</span></div>
        <div><Eye size={20} /><span>Visual attention</span></div>
        <div><BrainCircuit size={20} /><span>AI-assisted reporting</span></div>
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="section-heading">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

function Platform() {
  return (
    <section className="section platform-section" id="platform">
      <div className="container">
        <SectionHeading
          eyebrow="THE PLATFORM"
          title="Multiple signals. A clearer research picture."
          description="Bring complementary session inputs and review tools together in a practical workflow for cognitive and behavioral research."
        />
        <div className="capability-grid">
          {capabilities.map((item) => {
            const Icon = item.icon
            return (
              <article className="capability-card" key={item.number}>
                <div className="capability-card-top"><span>{item.number}</span><Icon size={25} strokeWidth={1.7} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="capability-detail"><CheckCircle2 size={15} /> {item.detail}</div>
              </article>
            )
          })}
        </div>
        <div className="platform-note">
          <Monitor size={19} />
          <p><strong>Designed for research sessions.</strong> The current application is Windows-based, with a server backend for session review and reporting.</p>
        </div>
      </div>
    </section>
  )
}

function Workflow() {
  return (
    <section className="section workflow-section" id="workflow">
      <div className="container workflow-layout">
        <div className="workflow-intro">
          <span className="section-eyebrow">A CONNECTED WORKFLOW</span>
          <h2>From study setup to useful outputs.</h2>
          <p>NeuroChallenge brings the steps of a research session into one connected process, so teams can focus on the question they are trying to answer.</p>
          <a className="text-link" href="#contact">See it in a demo <ArrowRight size={17} /></a>
        </div>
        <div className="workflow-steps">
          {steps.map((step, index) => (
            <article className="workflow-step" key={step.number}>
              <div className="step-number">{step.number}</div>
              <div className="step-copy"><h3>{step.title}</h3><p>{step.description}</p></div>
              {index < steps.length - 1 && <div className="step-connector" />}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


function HeatmapDemo() {
  return (
    <section className="section heatmap-section" id="heatmap-demo">
      <div className="container heatmap-layout">
        <div className="heatmap-copy">
          <span className="section-eyebrow">SEE A SESSION OUTPUT</span>
          <h2>Watch visual attention take shape.</h2>
          <p>
            This original demonstration shows a heatmap developing over packaging stimuli during a
            research session. It is a visual example of how gaze data can be reviewed—not a
            population-level conclusion or a purchase-intent score.
          </p>
          <div className="heatmap-points">
            <span><Eye size={17} /> Visual attention over stimuli</span>
            <span><Activity size={17} /> Session-based review</span>
          </div>
          <a className="text-link" href="#outputs">Explore the sample reports <ArrowRight size={17} /></a>
        </div>
        <div className="heatmap-video-card">
          <div className="video-card-heading">
            <span><i /> ORIGINAL HEATMAP DEMONSTRATION</span>
            <span>MP4 · supplied sample</span>
          </div>
          <video controls playsInline preload="metadata" aria-label="Original NeuroChallenge eye-tracking heatmap demonstration on packaging stimuli">
            <source src="/assets/heatmap-demo.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <p>Original demonstration footage supplied for the NeuroChallenge website.</p>
        </div>
      </div>
    </section>
  )
}

function Outputs() {
  return <ReportExplorer />
}

function Applications() {
  return (
    <section className="section applications-section" id="applications">
      <div className="container">
        <SectionHeading
          eyebrow="WHERE IT CAN BE APPLIED"
          title="Built around research questions."
          description="Explore how combined measures of visual attention and EEG-derived indicators can support different kinds of studies."
        />
        <div className="application-grid">
          {applications.map((item, index) => (
            <article className="application-card" key={item.title}>
              <span className="application-index">0{index + 1}</span>
              <span className="application-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ArrowRight className="application-arrow" size={19} />
            </article>
          ))}
        </div>
        <p className="application-footnote">Application scope depends on the study design, validated measures and the capabilities available in the current product.</p>
      </div>
    </section>
  )
}


function Compatibility() {
  return (
    <section className="compatibility-section">
      <div className="container compatibility-inner">
        <div><span className="section-eyebrow">SETUP & COMPATIBILITY</span><h2>Know what your study needs.</h2></div>
        <p>NeuroChallenge currently uses a Windows research application, a supported single-channel EEG setup and webcam-based gaze capture with calibration. Exact device models and project requirements are confirmed during consultation.</p>
        <a className="text-link" href="#contact">Talk to our team <ArrowRight size={17} /></a>
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <div>
          <span className="section-eyebrow">GOOD TO KNOW</span>
          <h2>Frequently asked questions.</h2>
          <p>Need details about a specific study or setup? Our team can help clarify what is supported.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}<span>+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'not-configured'>('idle')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

    if (!endpoint) {
      setFormStatus('not-configured')
      return
    }

    setFormStatus('submitting')
    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries())

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error('Form submission failed')

      form.reset()
      setFormStatus('success')
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <span className="section-eyebrow">LET'S TALK RESEARCH</span>
          <h2>Have a study in mind?</h2>
          <p>Tell us what you want to understand. We'll help you explore whether NeuroChallenge is a fit for your research workflow.</p>
          <div className="contact-email"><span className="email-mark">@</span><div><small>EMAIL OUR TEAM</small><a href="mailto:info@neurochallenge.ir">info@neurochallenge.ir</a></div></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Your name<input name="name" autoComplete="name" required placeholder="Name" /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
          </div>
          <label>Organization<input name="organization" autoComplete="organization" placeholder="Company or institution" /></label>
          <label>What would you like to study?<textarea name="goal" rows={4} required placeholder="Tell us briefly about your research question..." /></label>
          <label className="form-honeypot" aria-hidden="true">Leave this field empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
          <button className="button button-primary form-submit" type="submit" disabled={formStatus === 'submitting'}>
            {formStatus === 'submitting' ? 'Sending request…' : 'Request a demo'}
            <ArrowRight size={17} />
          </button>
          <p className="form-note">Your details will be sent securely through our form provider when the form is connected.</p>
          <p className={`form-status form-status-${formStatus}`} role="status" aria-live="polite">
            {formStatus === 'success' && 'Thank you. Your demo request has been submitted.'}
            {formStatus === 'error' && 'We could not submit your request. Please try again or email info@neurochallenge.ir.'}
            {formStatus === 'not-configured' && 'The demo form is not connected yet. Please email info@neurochallenge.ir for now.'}
          </p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="footer-brand" href="#home"><img src="/neurochallenge-logo.svg" alt="NeuroChallenge" /></a>
        <p>Cognitive & behavioral analytics for research teams.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} NeuroChallenge. All rights reserved.</span><span>Research with greater context.</span></div>
    </footer>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <IntroStrip />
        <Workflow />
        <Outputs />
        <HeatmapDemo />
        <Platform />
        <Applications />
        <Compatibility />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
