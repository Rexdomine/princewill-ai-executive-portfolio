const caseStudies = [
  {
    number: '01',
    title: 'AI Job Ops',
    label: 'Research · Preparation · Quality control',
    challenge: 'Turn a high-volume job search into focused, role-specific preparation without losing judgement or personal voice.',
    approach: 'Designed a structured AI-assisted workflow that moves from role discovery and fit analysis to tailored interview preparation, with every application and decision kept under human review.',
    value: 'A repeatable operating rhythm: clearer priorities, stronger preparation and an auditable path from opportunity to action.',
  },
  {
    number: '02',
    title: 'Groot Ops',
    label: 'Intake · Research · Approval',
    challenge: 'Give an executive visibility across incoming leads while preventing rushed or unapproved communication.',
    approach: 'Shaped a controlled workflow from request intake through research, draft preparation and approval, using a shared Sheets view and intentionally excluding automatic sending.',
    value: 'Leadership keeps final control while routine research, drafting and status tracking move forward with less friction.',
  },
  {
    number: '03',
    title: 'NiMet RTC',
    label: 'Process design · Stakeholders · Handoffs',
    challenge: 'Make a multi-stage training-centre journey easier to understand across applications, screening, approval and registration.',
    approach: 'Helped translate the end-to-end process into a clearer operational system, defining stages, ownership and the information needed at each handoff.',
    value: 'A more legible process for decision-makers and a more predictable experience for applicants and administrators.',
  },
  {
    number: '04',
    title: 'ShopSoma',
    label: 'Operations · Logistics · Exceptions',
    challenge: 'Create a lean fulfilment flow with clear accountability between hub operations and last-mile delivery.',
    approach: 'Mapped the workflow from hub quality control, packing and sealing through DHL handoff, with ownership and exception handling made explicit.',
    value: 'An executive-ready operating picture: who owns each step, where risk sits and what needs attention when the normal flow breaks.',
  },
];

const method = [
  ['Understand', 'Clarify the request, context, stakeholders and definition of done.'],
  ['Structure', 'Break the work into priorities, dependencies and visible checkpoints.'],
  ['Draft', 'Use AI to accelerate research, options and first-pass materials.'],
  ['Verify', 'Check facts, tone, confidentiality and alignment before anything leaves the workspace.'],
  ['Deliver', 'Package the result clearly, record decisions and close the loop.'],
];

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Princewill Ejiogu, home">
          <span>PE</span>
          <span className="wordmark-name">Princewill Ejiogu</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Selected work</a>
          <a href="#method">Method</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Executive operations · AI-assisted delivery</p>
            <h1 id="hero-title">Calm, accountable execution for leaders moving fast.</h1>
            <p className="hero-intro">
              I’m <strong>Princewill Ejiogu</strong>, an executive operations partner who uses AI to help leaders research faster, communicate clearly, organise priorities and move work from request to completion—without giving up human judgement.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore selected work
                <svg className="button-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none">
                  <path d="M3.25 3.25 12.75 12.75M5.25 12.75h7.5v-7.5" />
                </svg>
              </a>
              <a className="text-link" href="mailto:rextechng@gmail.com">rextechng@gmail.com</a>
            </div>
            <ul className="hero-signals" aria-label="Core strengths">
              <li>Research</li><li>Executive communication</li><li>Workflow design</li><li>Human review</li>
            </ul>
          </div>

          <div className="portrait-stage" aria-label="Portrait of Princewill Ejiogu">
            <div className="portrait-kicker" aria-hidden="true">Human judgement<br />AI leverage</div>
            <div className="portrait-frame">
              <img src="/princewill-ejiogu.jpg" alt="Princewill Ejiogu" width="900" height="1200" fetchPriority="high" />
            </div>
            <div className="portrait-caption">
              <span className="availability-dot" aria-hidden="true" />
              <span>Available remotely</span>
            </div>
          </div>
        </section>

        <section className="principles section-shell" aria-labelledby="principles-title">
          <div className="section-heading compact">
            <p className="eyebrow">How I operate</p>
            <h2 id="principles-title">AI does the acceleration.<br />I keep the accountability.</h2>
          </div>
          <div className="principle-grid">
            <article><span>01</span><h3>Clarity before speed</h3><p>I define the objective, audience and approval path before tools enter the workflow.</p></article>
            <article><span>02</span><h3>Visible progress</h3><p>I turn ambiguous requests into priorities, checkpoints and an executive-readable status view.</p></article>
            <article><span>03</span><h3>Human control</h3><p>AI can research and draft; sensitive decisions, external communication and final approval stay human.</p></article>
          </div>
        </section>

        <section className="work section-shell" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <p className="eyebrow">Selected operational work</p>
            <h2 id="work-title">Four examples of turning complexity into forward motion.</h2>
            <p>These projects span research, administration, stakeholder coordination and process design. The common thread is practical: understand the work, create visibility and help the right person make the next decision.</p>
          </div>
          <div className="case-list">
            {caseStudies.map((item) => (
              <article className="case" key={item.number}>
                <div className="case-index"><span>{item.number}</span><p>{item.label}</p></div>
                <div className="case-body">
                  <h3>{item.title}</h3>
                  <dl>
                    <div><dt>Challenge</dt><dd>{item.challenge}</dd></div>
                    <div><dt>Approach</dt><dd>{item.approach}</dd></div>
                    <div><dt>Executive value</dt><dd>{item.value}</dd></div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="method section-shell" id="method" aria-labelledby="method-title">
          <div className="section-heading compact">
            <p className="eyebrow">My working method</p>
            <h2 id="method-title">A simple system for reliable delivery.</h2>
          </div>
          <ol className="method-list">
            {method.map(([title, text], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="capabilities section-shell" aria-labelledby="capabilities-title">
          <div className="capability-intro">
            <p className="eyebrow">What I bring</p>
            <h2 id="capabilities-title">A bridge between an executive’s intent and the work required to realise it.</h2>
          </div>
          <div className="capability-columns">
            <div><h3>Executive support</h3><ul><li>Research briefs and decision support</li><li>Priority and action tracking</li><li>Clear written communication</li><li>Meeting preparation and follow-through</li></ul></div>
            <div><h3>AI-enabled operations</h3><ul><li>Prompt and workflow design</li><li>First-draft acceleration</li><li>Process mapping and documentation</li><li>Verification and human approval gates</li></ul></div>
            <div><h3>Working toolkit</h3><ul><li>Google Workspace</li><li>Microsoft 365 and Power Platform</li><li>AI assistants and research tools</li><li>Project and workflow systems</li></ul></div>
          </div>
        </section>

        <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">Ready for the next conversation</p>
          <h2 id="contact-title">Need someone who can bring order, momentum and thoughtful AI support to the work?</h2>
          <a className="button button-light" href="mailto:rextechng@gmail.com">Start a conversation <span aria-hidden="true">→</span></a>
          <p className="contact-note">Every workflow is designed around confidentiality, least-necessary data access and human approval before consequential action.</p>
        </section>
      </main>

      <footer><span>Princewill Ejiogu</span><span>AI Executive Assistant portfolio</span><span>© 2026</span></footer>
    </>
  );
}

export default App;
