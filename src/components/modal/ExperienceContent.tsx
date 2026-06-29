/**
 * ExperienceContent.tsx
 * ======================
 * Content for the Experience modal -- formatted text sections (not a PDF
 * embed, since the Resume modal already covers the document case).
 */

interface ExperienceEntry {
  role: string
  org: string
  period: string
  bullets: string[]
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'IT Support / NOC',
    org: '[Greenwire, Anderson Auto]',
    period: '[June 2024] -- [April 2026]',
    bullets: [
      'Administered Microsoft 365 and Google Workspace accounts for multiple client organizations, managing user provisioning, permissions, and security configurations.',  
      'Monitored NOC dashboards, triaged incidents, and escalated per SLA.',
      'Documented recurring issues and contributed to internal knowledge base.',
    ],
  },
  {
    role: 'Software Developer',
    org: '[Paragon Flight]',
    period: '[December 2022] -- [June 2024]',
    bullets: [
      'Designed and implemented new features for a proprietary flight school CRM platform, serving one of the largest flight training operations in the U.S., using TypeScript, PHP, Angular, and Laravel',
      'Performed RESTful API architecture, full-stack development and software testing within an Agile SDLC environment, collaborating closely within a two-person development team.',
      'Wrote and maintained automated test scripts using Gherkin and WebdriverIO to identify bugs and validate feature functionality.'
    ],
  },
]

export function ExperienceContent() {
  return (
    <>
      <h3 className="glow-text">Professional Experience</h3>
      <p style={{ marginBottom: 24 }}>
        A summary of relevant roles and responsibilities. See the full
        resume for complete details.
      </p>

      {EXPERIENCE.map((entry, i) => (
        <div key={i} style={{ marginBottom: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
            <strong className="glow-text" style={{ fontSize: 15 }}>
              {entry.role}
            </strong>
            <span style={{ fontSize: 13, opacity: 0.7 }}>{entry.period}</span>
          </div>
          <div style={{ fontSize: 13.5, opacity: 0.85, marginBottom: 8 }}>{entry.org}</div>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {entry.bullets.map((b, j) => (
              <li key={j}>{b}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )
}