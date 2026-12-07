
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import './App.css'

type ResumeData = {
  name: string
  title: string
  email: string
  phone: string
  summary: string
  education: string
  experience: string
  skills: string
}

const initialData: ResumeData = {
  name: '',
  title: '',
  email: '',
  phone: '',
  summary: '',
  education: '',
  experience: '',
  skills: '',
}

function App() {
  const [isBuilder, setIsBuilder] = useState(false)
  const [resume, setResume] = useState<ResumeData>(initialData)
  const [isImproving, setIsImproving] = useState(false)
  const [aiError, setAiError] = useState('')
  const [originalSummary, setOriginalSummary] = useState('')
  const [isImprovingExperience, setIsImprovingExperience] = useState(false)
  const [experienceError, setExperienceError] = useState('')
  const [isImprovingSkills, setIsImprovingSkills] = useState(false)
  const [skillsError, setSkillsError] = useState('')

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target

    setResume((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

async function handleImproveSummary() {
  if (!resume.summary.trim()) {
    setAiError('Please write a summary first.')
    return
  }

  setIsImproving(true)
  setAiError('')

  try {
    const response = await fetch('/api/improve-summary', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ summary: resume.summary }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong.')
    }

    setOriginalSummary((previous) => previous || resume.summary)

    setResume((previous) => ({
      ...previous,
      summary: data.improvedSummary,
    }))
  } catch (error) {
    setAiError(
      error instanceof Error ? error.message : 'Unable to improve summary.'
    )
  } finally {
    setIsImproving(false)
  }
}

async function handleImproveExperience() {
  if (!resume.experience.trim()) {
    setExperienceError('Please enter your work experience first.')
    return
  }

  setIsImprovingExperience(true)
  setExperienceError('')

  try {
    const response = await fetch('/api/improve-experience', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ experience: resume.experience }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong.')
    }

    setResume((previous) => ({
      ...previous,
      experience: data.improvedExperience,
    }))
  } catch (error) {
    setExperienceError(
      error instanceof Error
        ? error.message
        : 'Unable to improve work experience.'
    )
  } finally {
    setIsImprovingExperience(false)
  }
}
async function handleImproveSkills() {
  if (!resume.skills.trim()) {
    setSkillsError('Please enter your skills first.')
    return
  }

  setIsImprovingSkills(true)
  setSkillsError('')

  try {
    const response = await fetch('/api/improve-skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ skills: resume.skills }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong.')
    }

    setResume((previous) => ({
      ...previous,
      skills: data.improvedSkills,
    }))
  } catch (error) {
    setSkillsError(
      error instanceof Error ? error.message : 'Unable to improve skills.'
    )
  } finally {
    setIsImprovingSkills(false)
  }
}

function handleRestoreSummary() {
  if (!originalSummary) return

  setResume((previous) => ({
    ...previous,
    summary: originalSummary,
  }))

  setOriginalSummary('')
}


  function handleReset() {
    setResume(initialData)
  }

  if (isBuilder) {
    return (
      <div className="builder-page">
        <header className="navbar">
          <a href="#" className="logo" onClick={() => setIsBuilder(false)}>
            CV<span>craft</span>.
          </a>
          <button className="nav-button" onClick={() => setIsBuilder(false)}>
            Back to home
          </button>
        </header>

        <main className="builder-container">
          <div className="builder-heading">
            <span className="eyebrow">YOUR CAREER STARTS HERE</span>
            <h1>Build your resume.</h1>
            <p>Enter your details and watch your resume take shape.</p>
          </div>

          <div className="builder-grid">
            <section className="form-card">
              <h2>Personal information</h2>
              <p className="form-description">
                Tell us a little about yourself.
              </p>

              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                value={resume.name}
                onChange={handleChange}
                placeholder="e.g. Jane Doe"
              />

              <label htmlFor="title">Professional title</label>
              <input
                id="title"
                name="title"
                value={resume.title}
                onChange={handleChange}
                placeholder="e.g. Software Engineer"
              />

              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={resume.email}
                onChange={handleChange}
                placeholder="jane@example.com"
              />

              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                name="phone"
                value={resume.phone}
                onChange={handleChange}
                placeholder="+251 ..."
              />

              <label htmlFor="summary">Professional summary</label>
              <textarea
                id="summary"
                name="summary"
                value={resume.summary}
                onChange={handleChange}
                placeholder="Write a short introduction about yourself..."
                rows={4}
              />
              <button
                type="button"
                className="ai-button"
                onClick={handleImproveSummary}
                disabled={isImproving}
              >
                {isImproving ? 'Improving...' : '✦ Improve with AI'}
              </button>
              
              {aiError && <p className="ai-error">{aiError}</p>}
              
              {originalSummary && (
               <button
                 type="button"
                 className="reset-button"
                 onClick={handleRestoreSummary}
               >
                 ↶ Restore original summary
               </button>
              )}

              <h2 className="form-subheading">Education</h2>
              <textarea
                id="education"
                name="education"
                value={resume.education}
                onChange={handleChange}
                placeholder="Your degree, institution and graduation year..."
                rows={3}
              />

              <h2 className="form-subheading">Work experience</h2>
              <textarea
                id="experience"
                name="experience"
                value={resume.experience}
                onChange={handleChange}
                placeholder="Your previous roles, responsibilities and achievements..."
                rows={4}
              />
              <button
                type="button"
                className="ai-button"
                onClick={handleImproveExperience}
                disabled={isImprovingExperience}
              >
                {isImprovingExperience ? 'Improving...' : '✦ Improve with AI'}
              </button>
              
              {experienceError && (
                <p className="ai-error">{experienceError}</p>
              )}

              <h2 className="form-subheading">Skills</h2>
              <textarea
                id="skills"
                name="skills"
                value={resume.skills}
                onChange={handleChange}
                placeholder="e.g. Communication, Excel, React, Accounting..."
                rows={3}
              />
              <button
                type="button"
                className="ai-button"
                onClick={handleImproveSkills}
                disabled={isImprovingSkills}
              >
                {isImprovingSkills ? 'Improving...' : '✦ Improve with AI'}
              </button>
              
              {skillsError && <p className="ai-error">{skillsError}</p>}

              <button className="reset-button" onClick={handleReset}>
                Clear all fields
              </button>
            </section>

            <section className="preview-card">
              <div className="preview-heading">
                <div>
                  <span className="eyebrow">LIVE PREVIEW</span>
                  <h2>Your resume</h2>
                </div>
                
                <button
                  className="nav-button"
                  onClick={() => window.print()}
                >
                  Download PDF ↓
                </button>
              </div>

              <div className="document">
                <div className="document-header">
                  <h1>{resume.name || 'Your Name'}</h1>
                  <p>{resume.title || 'Your Professional Title'}</p>
                  <div className="document-contact">
                    {resume.email && <span>{resume.email}</span>}
                    {resume.phone && <span>{resume.phone}</span>}
                  </div>
                </div>

                <div className="document-section">
                  <h3>PROFILE</h3>
                  <p>{resume.summary || 'Your professional summary will appear here.'}</p>
                </div>

                <div className="document-section">
                  <h3>EDUCATION</h3>
                  <p>{resume.education || 'Your education details will appear here.'}</p>
                </div>

                <div className="document-section">
                  <h3>EXPERIENCE</h3>
                  <p>{resume.experience || 'Your work experience will appear here.'}</p>
                </div>

                <div className="document-section">
                  <h3>SKILLS</h3>
                  <div className="skills-content">
                    <ReactMarkdown>{resume.skills || 'Your skills will appear here.'}</ReactMarkdown>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="navbar">
        <a href="/" className="logo">
          CV<span>craft</span>.
        </a>

        <nav>
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <button
          className="nav-button"
          onClick={() => setIsBuilder(true)}
        >
          Build my resume
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">
              YOUR CAREER, BEAUTIFULLY PRESENTED
            </span>

            <h1>
              Your next opportunity
              <br />
              starts with a <span>great resume.</span>
            </h1>

            <p>
              Create a professional resume that tells your story.
              Get intelligent writing assistance and build a resume
              you're proud to share.
            </p>

            <button
              className="primary-button"
              onClick={() => setIsBuilder(true)}
            >
              Create my resume →
            </button>

            <div className="hero-note">
              Simple. Professional. Made for you.
            </div>
          </div>

          <div className="resume-card">
            <div className="resume-top">
              <div className="avatar">JD</div>
              <div>
                <h2>Jane Doe</h2>
                <p>Marketing Professional</p>
              </div>
            </div>

            <div className="resume-section">
              <h3>PROFILE</h3>
              <p>Creative professional passionate about building meaningful brands and delivering impactful results.</p>
            </div>

            <div className="resume-section">
              <h3>EXPERIENCE</h3>
              <strong>Marketing Coordinator</strong>
              <p>Creative Studio · 2023 – Present</p>
              <div className="resume-line" />
              <strong>Marketing Assistant</strong>
              <p>Bright Agency · 2021 – 2023</p>
            </div>

            <div className="resume-section">
              <h3>EDUCATION</h3>
              <strong>Bachelor's Degree</strong>
              <p>University of Excellence · 2021</p>
            </div>

            <div className="resume-section">
              <h3>SKILLS</h3>
              <div className="skill-list">
                <span>Communication</span>
                <span>Leadership</span>
                <span>Marketing</span>
              </div>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <span className="eyebrow">WHY CVCRAFT?</span>
          <h2>Everything you need to stand out.</h2>

          <div className="feature-grid">
            <article>
              <span>✦</span>
              <h3>AI Writing Assistant</h3>
              <p>Turn your experience into clear, professional resume content.</p>
            </article>

            <article>
              <span>▤</span>
              <h3>Professional Design</h3>
              <p>Present your experience in a clean and organized format.</p>
            </article>

            <article>
              <span>↓</span>
              <h3>Ready to Download</h3>
              <p>Prepare a polished resume you can share with employers.</p>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <a href="/" className="logo">CV<span>craft</span>.</a>
        <p>Build your story. Create your opportunity.</p>
        <small>© 2026 CVCraft. All rights reserved.</small>
      </footer>
    </div>
  )
}

export default App
