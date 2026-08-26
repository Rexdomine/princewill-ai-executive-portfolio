const capabilityPillars = [
  {
    number: '01',
    title: 'Build',
    text: 'Turn product ideas and messy requirements into features people can actually use, from interface work to backend flow and release prep.',
  },
  {
    number: '02',
    title: 'Automate',
    text: 'Set up workflows that connect AI tools, APIs, webhooks, business rules and human checkpoints so repetitive work moves faster without getting sloppy.',
  },
  {
    number: '03',
    title: 'Orchestrate',
    text: 'Run specialised agents across planning, implementation, debugging, review and deployment while keeping the context, constraints and ownership clear.',
  },
  {
    number: '04',
    title: 'Evaluate',
    text: 'Set the acceptance bar, test critical paths, reproduce failures and check the work before it becomes a handoff, pull request or production release.',
  },
];

const agentPlatforms = [
  {
    name: 'OpenClaw',
    logo: '/logos/openclaw.svg',
    logoAlt: 'OpenClaw logo',
    label: 'Agent deployment · local execution · tool integrations',
    description:
      'Hands-on experience deploying and operating agent workflows with OpenClaw, using it as part of a practical AI toolchain for execution, integrations and task automation.',
    link: 'https://openclaw.ai',
    cta: 'View platform',
  },
  {
    name: 'Hermes Agent',
    logo: '/logos/hermes-agent-badge.webp',
    logoAlt: 'Hermes Agent mark',
    label: 'Persistent skills · messaging surfaces · autonomous workflows',
    description:
      'Extensive experience using Hermes Agent to coordinate tools, browser work, memory, automation, multi-step execution and controlled delivery across real projects.',
    link: 'https://hermes-agent.nousresearch.com/',
    cta: 'View platform',
  },
];

const additionalExperience = [
  {
    name: 'Codex',
    logo: '/logos-official/codex.png',
    logoAlt: 'Codex official site icon',
    note: 'AI coding workflows and implementation acceleration',
    link: 'https://openai.com/codex/',
  },
  {
    name: 'Claude Code',
    logo: '/logos-official/claude-code.png',
    logoAlt: 'Claude Code official site icon',
    note: 'Structured execution, review support and debugging',
    link: 'https://www.anthropic.com/claude-code',
  },
  {
    name: 'Cursor',
    logo: '/logos-official/cursor.png',
    logoAlt: 'Cursor official site icon',
    note: 'Fast iteration across product, frontend and backend changes',
    link: 'https://www.cursor.com/',
  },
  {
    name: 'Model Context Protocol',
    logo: '/logos-official/mcp.png',
    logoAlt: 'Model Context Protocol official site icon',
    note: 'Tool connectivity and dependable context-sharing across systems',
    link: 'https://modelcontextprotocol.io/',
  },
];

const deliveryExperience = [
  'REST APIs',
  'Webhooks',
  'Databases',
  'Staging validation',
  'Release preparation',
];

const caseStudies = [
  {
    number: '01',
    title: 'Hermes',
    label: 'AI product delivery · payments · release control',
    challenge:
      'Move product work from requirements through implementation, staging validation and release preparation across workflows that involve payments, webhooks and database-backed journeys.',
    approach:
      'Coordinate AI-assisted implementation, debugging, review and verification across frontend and backend work, while defining expected behaviour, acceptance criteria and human approval gates.',
    value:
      'A stronger delivery system: faster execution without surrendering control, clearer release readiness and better confidence around critical product behaviour.',
  },
  {
    number: '02',
    title: 'CounterFix',
    label: 'Authentication workflows · dashboards · automation',
    challenge:
      'Translate manufacturer and brand requirements into a product authentication platform with QR and NFC verification, administrative workflows and operational clarity.',
    approach:
      'Break roadmap goals into structured features, coordinate agent-assisted implementation and validate verification journeys, dashboards, edge cases and documentation before release.',
    value:
      'A more dependable product workflow across verification, administration and brand-facing operations.',
  },
  {
    number: '03',
    title: 'ShopSoma',
    label: 'E-commerce · customer journeys · deployment prep',
    challenge:
      'Deliver e-commerce workflows that hold together across interface work, backend logic, operational flow and customer-critical paths.',
    approach:
      'Use AI-assisted delivery to structure implementation tasks, review generated code, test customer journeys and prepare the system for dependable deployment.',
    value:
      'Cleaner execution across buying flows, product operations and release preparation.',
  },
  {
    number: '04',
    title: 'DEDA Hospital AI Project',
    label: 'Conversational AI · workflow mapping · testing',
    challenge:
      'Design and test a conversational assistant that could support patient enquiries, scheduling and operational handoffs in a healthcare setting.',
    approach:
      'Map administrative requirements into conversation flows and backend workflows, then test relevance, fallback behaviour and consistency before implementation moved forward.',
    value:
      'A more reliable AI-assisted support experience grounded in operational reality rather than demo behaviour.',
  },
];

const method = [
  ['Understand', 'Clarify the requirement, operating context, stakeholders, risks and definition of done before assigning work to tools or agents.'],
  ['Structure', 'Break the problem into scoped workflows, task lanes, dependencies and acceptance criteria that make execution more reliable.'],
  ['Execute', 'Use AI agents, engineering tools and automations to accelerate implementation, research, testing and delivery across the right surfaces.'],
  ['Verify', 'Review outputs, test critical paths, reproduce failures and check quality before anything becomes a handoff, pull request or release candidate.'],
  ['Deploy', 'Prepare the final candidate carefully, confirm readiness and move from staging or preview to live delivery with human accountability intact.'],
];

const roleTargets = [
  'AI Product Engineer',
  'AI Automation Engineer',
  'AI Implementation Specialist',
  'AI Workflow / Operations Specialist',
  'AI Agent QA & Evaluation Specialist',
  'AI Integrations & Delivery Specialist',
];

function GitHubIcon() {
  return (
    <svg className="button-icon" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8a8.01 8.01 0 0 0 5.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.66 7.66 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Princewill Ejiogu, home">
          <span>PE</span>
          <span className="wordmark-name">Princewill Ejiogu</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#agents">Agent systems</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">AI product delivery · automation · agent systems</p>
            <h1 id="hero-title">I use AI to build, test and ship systems that make work move.</h1>
            <p className="hero-intro">
              I’m <strong>Princewill Ejiogu</strong>, an AI product and automation specialist. I turn ideas,
              requirements and rough workflows into working systems, then stay close to the testing and delivery so
              the final result holds up.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore selected work
                <svg className="button-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none">
                  <path d="M3.25 3.25 12.75 12.75M5.25 12.75h7.5v-7.5" />
                </svg>
              </a>
              <a
                className="button button-secondary"
                href="https://github.com/rexdomine/"
                target="_blank"
                rel="noreferrer"
                aria-label="View Princewill Ejiogu's GitHub profile"
              >
                <span className="button-icon-wrap" aria-hidden="true">
                  <GitHubIcon />
                </span>
                View GitHub profile
                <svg className="button-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none">
                  <path d="M3.25 3.25 12.75 12.75M5.25 12.75h7.5v-7.5" />
                </svg>
              </a>
              <a className="text-link" href="mailto:rextechng@gmail.com">
                rextechng@gmail.com
              </a>
            </div>
            <ul className="hero-signals" aria-label="Core strengths">
              <li>Agent orchestration</li>
              <li>Workflow automation</li>
              <li>QA & release control</li>
              <li>Human accountability</li>
            </ul>
          </div>

          <div className="portrait-stage" aria-label="Portrait of Princewill Ejiogu">
            <div className="portrait-kicker" aria-hidden="true">
              Human judgement
              <br />
              AI leverage
            </div>
            <div className="portrait-frame">
              <img src="/princewill-ejiogu.jpg" alt="Princewill Ejiogu" fetchPriority="high" />
            </div>
            <div className="portrait-caption">
              <span className="availability-dot" aria-hidden="true" />
              <span>Available for remote opportunities</span>
            </div>
          </div>
        </section>

        <section className="positioning section-shell" aria-labelledby="positioning-title">
          <div className="section-heading">
            <p className="eyebrow">Professional focus</p>
            <h2 id="positioning-title">One way of working, several roles it fits.</h2>
            <p>
              I work across implementation, automation, agent coordination and QA. The pattern is usually the same:
              use AI to move faster, check the work properly and ship something people can rely on.
            </p>
          </div>
          <div className="role-grid" aria-label="Role alignment">
            {roleTargets.map((role) => (
              <article className="role-card" key={role}>
                <span className="role-card-mark" aria-hidden="true">
                  ●
                </span>
                <p>{role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="principles section-shell" id="capabilities" aria-labelledby="principles-title">
          <div className="section-heading compact">
            <p className="eyebrow">Capability pillars</p>
            <h2 id="principles-title">From requirements to release, this is the part I handle well.</h2>
          </div>
          <div className="principle-grid principle-grid-four">
            {capabilityPillars.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="agent-systems section-shell" id="agents" aria-labelledby="agents-title">
          <div className="section-heading">
            <p className="eyebrow">Agent systems</p>
            <h2 id="agents-title">Hands-on experience running AI agents with real tools.</h2>
            <p>
              I use agent toolchains like OpenClaw and Hermes Agent to handle multi-step tasks, tool use, messaging
              workflows, browser tasks and carefully controlled autonomous runs.
            </p>
          </div>
          <div className="platform-grid">
            {agentPlatforms.map((platform) => (
              <a className="platform-card" key={platform.name} href={platform.link} target="_blank" rel="noreferrer">
                <div className="platform-brand">
                  <img src={platform.logo} alt={platform.logoAlt} />
                  <div>
                    <p className="platform-name">{platform.name}</p>
                    <p className="platform-label">{platform.label}</p>
                  </div>
                </div>
                <p className="platform-description">{platform.description}</p>
                <span className="platform-cta">
                  {platform.cta}
                  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
                    <path d="M4 12L12 4M6 4h6v6" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
          <div className="tool-note" aria-labelledby="tooling-title">
            <div className="tool-note-heading">
              <p className="eyebrow">Extended tooling experience</p>
              <h3 id="tooling-title">The wider stack behind the work.</h3>
              <p>
                Beyond the core agent platforms, I also work across the coding tools, protocols and release layers that
                make AI-assisted execution usable in real delivery work.
              </p>
            </div>
            <div className="experience-grid" aria-label="Additional tooling experience">
              {additionalExperience.map((tool) => (
                <a className="experience-card" key={tool.name} href={tool.link} target="_blank" rel="noreferrer">
                  <div className="experience-brand">
                    <img src={tool.logo} alt={tool.logoAlt} />
                    <div>
                      <p className="experience-name">{tool.name}</p>
                      <p className="experience-copy">{tool.note}</p>
                    </div>
                  </div>
                  <span className="experience-cta">
                    Explore tool
                    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
                      <path d="M4 12L12 4M6 4h6v6" />
                    </svg>
                  </span>
                </a>
              ))}
            </div>
            <div className="delivery-pill-row" aria-label="Delivery and integration experience">
              {deliveryExperience.map((item) => (
                <span className="delivery-pill" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="work section-shell" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title">A few examples of how I use AI in product and delivery work.</h2>
            <p>
              These examples cover product engineering, workflow automation, conversational systems, customer journeys
              and release control. The thread running through them is simple: define the work clearly, use AI where it
              helps and keep the quality bar high.
            </p>
          </div>
          <div className="case-list">
            {caseStudies.map((item) => (
              <article className="case" key={item.number}>
                <div className="case-index">
                  <span>{item.number}</span>
                  <p>{item.label}</p>
                </div>
                <div className="case-body">
                  <h3>{item.title}</h3>
                  <dl>
                    <div>
                      <dt>Challenge</dt>
                      <dd>{item.challenge}</dd>
                    </div>
                    <div>
                      <dt>Approach</dt>
                      <dd>{item.approach}</dd>
                    </div>
                    <div>
                      <dt>Value</dt>
                      <dd>{item.value}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="method section-shell" id="method" aria-labelledby="method-title">
          <div className="section-heading compact">
            <p className="eyebrow">Working method</p>
            <h2 id="method-title">A repeatable way of working with AI.</h2>
          </div>
          <ol className="method-list">
            {method.map(([title, text], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="capabilities section-shell" aria-labelledby="capabilities-title">
          <div className="capability-intro">
            <p className="eyebrow">What I bring</p>
            <h2 id="capabilities-title">I help teams turn AI capability into work they can trust.</h2>
          </div>
          <div className="capability-columns">
            <div>
              <h3>Implementation</h3>
              <ul>
                <li>Product requirements and feature scoping</li>
                <li>Frontend and backend workflow delivery</li>
                <li>API, database and integration-aware execution</li>
                <li>Deployment prep and production discipline</li>
              </ul>
            </div>
            <div>
              <h3>Automation</h3>
              <ul>
                <li>n8n and workflow design</li>
                <li>Webhooks, tool calling and system orchestration</li>
                <li>Parallel agent task coordination</li>
                <li>Context management and approval gates</li>
              </ul>
            </div>
            <div>
              <h3>Quality control</h3>
              <ul>
                <li>Acceptance criteria and test scenario design</li>
                <li>Agent output review and defect reproduction</li>
                <li>Critical-path validation before release</li>
                <li>Human oversight for consequential actions</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">Ready for the next build</p>
          <h2 id="contact-title">If you need someone who can use AI to build, automate, test and ship real work, let’s talk.</h2>
          <div className="contact-actions">
            <a className="button button-light" href="mailto:rextechng@gmail.com">
              Start a conversation
              <svg className="button-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none">
                <path d="M3.25 3.25 12.75 12.75M5.25 12.75h7.5v-7.5" />
              </svg>
            </a>
            <a
              className="button button-outline-light"
              href="https://github.com/rexdomine/"
              target="_blank"
              rel="noreferrer"
              aria-label="Open Princewill Ejiogu's GitHub profile"
            >
              <span className="button-icon-wrap" aria-hidden="true">
                <GitHubIcon />
              </span>
              GitHub profile
              <svg className="button-arrow" aria-hidden="true" viewBox="0 0 16 16" fill="none">
                <path d="M3.25 3.25 12.75 12.75M5.25 12.75h7.5v-7.5" />
              </svg>
            </a>
          </div>
          <p className="contact-note">
            I keep the human checks in place, stay clear about ownership and treat release work with the care it needs.
          </p>
        </section>
      </main>

      <footer>
        <span>Princewill Ejiogu</span>
        <span>AI product, automation & agent systems portfolio</span>
        <span>© 2026</span>
      </footer>
    </>
  );
}

export default App;
