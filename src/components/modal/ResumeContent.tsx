/**
 * =================
 * Content for the Resume modal: a styled wrapper around an embedded PDF.
 *
 * Browser PDF embedding via <iframe>
 */

const RESUME_PDF_PATH = '/Andrew_Asencio-Resume.pdf'

export function ResumeContent() {
  return (
    <>
      <h3 className="glow-text">Andrew Asencio</h3>
      <p>
        IT professional and enthusiast with 5+ years of experience delivering software and hardware solutions through
        network operations resolution. Please check my resume below for more information.
      </p>

      <p style={{ marginTop: 16, fontSize: 13, opacity: 0.75 }}>
        Having trouble viewing?{' '}
        <a
          href={RESUME_PDF_PATH}
          target="_blank"
          rel="noopener noreferrer"
          className="glow-text"
          style={{ textDecoration: 'underline' }}
        >
          Open in a new tab
        </a>{' '}
        or{' '}
        <a
          href={RESUME_PDF_PATH}
          download
          className="glow-text"
          style={{ textDecoration: 'underline' }}
        >
          download the PDF
        </a>
        .
      </p>

      <div className="pdf-embed-wrapper">
        <iframe src={RESUME_PDF_PATH} title="Resume" />
      </div>
    </>
  )
}