/**
 * AssessmentTool.jsx — Shared single-page assessment component
 * All questions visible at once (esgpulse style), no step-by-step
 * Place in: src/components/ui/AssessmentTool.jsx
 */
import { useState } from 'react'
import { CheckCircle, ExternalLink, Award, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react'

const EMERALD = '#2ECC71'
const BG = '#0F0F17'
const CARD = '#111118'
const BORDER = '#1E1E2E'
const MUTED = '#8892A4'

function getMaturityColor(score) {
  if (score >= 80) return '#2ECC71'
  if (score >= 60) return '#1ABC9C'
  if (score >= 40) return '#F59E0B'
  if (score >= 20) return '#E67E22'
  return '#EF4444'
}

function getMaturityLabel(score) {
  if (score >= 80) return { label: 'Leading', desc: 'Exceptional ESG performance — industry benchmark.' }
  if (score >= 60) return { label: 'Advanced', desc: 'Strong ESG foundations with clear competitive advantage.' }
  if (score >= 40) return { label: 'Developing', desc: 'ESG programme in progress — key gaps remain.' }
  if (score >= 20) return { label: 'Initial', desc: 'Early-stage ESG awareness — significant opportunity.' }
  return { label: 'Critical', desc: 'Urgent action required across all ESG dimensions.' }
}

// Single-page result display — no preview/export
function ResultPanel({ score, sections, answers, ctaUrl, ctaLabel, platform }) {
  const color = getMaturityColor(score)
  const maturity = getMaturityLabel(score)
  const circumference = 2 * Math.PI * 52
  const offset = circumference - (score / 100) * circumference

  // Domain scores
  const domainScores = sections.map(section => {
    const sectionAnswers = section.questions.map(q => answers[q.id] || 0)
    const max = section.questions.length * 4
    const total = sectionAnswers.reduce((a, b) => a + b, 0)
    return { label: section.label, score: max > 0 ? Math.round((total / max) * 100) : 0 }
  })

  // Improvement tips based on lowest scoring domains
  const sorted = [...domainScores].sort((a, b) => a.score - b.score)
  const tips = sorted.slice(0, 3).map(d => `Improve your ${d.label} score — currently at ${d.score}%. Focus on establishing formal policies and measurable targets in this area.`)

  return (
    <div className="space-y-6 mt-8">
      {/* Score hero */}
      <div className="rounded-2xl border p-8 text-center" style={{ backgroundColor: '#0D0D15', borderColor: color + '40' }}>
        <p className="text-sm mb-4" style={{ color: MUTED }}>Your Assessment Score</p>
        <div className="flex justify-center mb-4">
          <div className="relative w-36 h-36">
            <svg width="144" height="144" className="-rotate-90">
              <circle cx="72" cy="72" r="52" fill="none" stroke="#1A1A2E" strokeWidth="10" />
              <circle cx="72" cy="72" r="52" fill="none" stroke={color} strokeWidth="10"
                strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
                style={{ transition: 'stroke-dashoffset 1s ease' }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black" style={{ color }}>{score}</span>
              <span className="text-xs" style={{ color: MUTED }}>/ 100</span>
            </div>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-2"
          style={{ backgroundColor: color + '20', color }}>
          <Award style={{ width: 14, height: 14 }} /> {maturity.label}
        </div>
        <p className="text-sm max-w-md mx-auto" style={{ color: MUTED }}>{maturity.desc}</p>
        <div className="mt-2 text-xs px-3 py-1 rounded-full inline-block font-semibold" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: MUTED }}>
          Powered by {platform}
        </div>
      </div>

      {/* Domain breakdown */}
      <div className="rounded-2xl border p-6" style={{ backgroundColor: CARD, borderColor: BORDER }}>
        <h3 className="font-bold text-white mb-4">Domain Breakdown</h3>
        <div className="space-y-3">
          {domainScores.map((d, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-1">
                <span style={{ color: MUTED }}>{d.label}</span>
                <span className="font-bold" style={{ color: getMaturityColor(d.score) }}>{d.score}%</span>
              </div>
              <div className="h-2 rounded-full" style={{ backgroundColor: '#1A1A2E' }}>
                <div className="h-2 rounded-full transition-all duration-700"
                  style={{ width: `${d.score}%`, backgroundColor: getMaturityColor(d.score) }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Improvement tips */}
      <div className="rounded-2xl border p-6" style={{ backgroundColor: CARD, borderColor: BORDER }}>
        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
          <AlertTriangle style={{ width: 16, height: 16, color: '#F59E0B' }} /> Top Improvement Areas
        </h3>
        <ul className="space-y-3">
          {tips.map((tip, i) => (
            <li key={i} className="flex gap-3 text-sm" style={{ color: MUTED }}>
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5"
                style={{ backgroundColor: 'rgba(46,204,113,0.15)', color: EMERALD }}>{i + 1}</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA — the only action available */}
      <div className="rounded-2xl border p-8 text-center" style={{ backgroundColor: '#0D1B12', borderColor: EMERALD + '40' }}>
        <h3 className="text-xl font-black text-white mb-2">Ready to Take Action?</h3>
        <p className="text-sm mb-6 max-w-sm mx-auto" style={{ color: MUTED }}>
          Get full reporting, benchmarking, and compliance tools on {platform}. Start your free trial — no credit card required.
        </p>
        <a href={ctaUrl} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-black text-base transition-all"
          style={{ backgroundColor: EMERALD, color: '#000' }}>
          {ctaLabel} <ExternalLink style={{ width: 16, height: 16 }} />
        </a>
        <p className="text-xs mt-3" style={{ color: MUTED }}>You'll be redirected to {platform}</p>
      </div>
    </div>
  )
}

/**
 * AssessmentTool — main component
 *
 * Props:
 *   toolName     — string
 *   description  — string
 *   sections     — [{ label, questions: [{ id, text, options: [{label, value}] }] }]
 *   ctaUrl       — string (redirect URL)
 *   ctaLabel     — string
 *   platform     — string (e.g. "Ecoreporting")
 *   accentColor  — optional hex
 */
export default function AssessmentTool({ toolName, description, sections, ctaUrl, ctaLabel = 'Start Free Trial', platform = 'Ecoreporting', accentColor = EMERALD }) {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [collapsed, setCollapsed] = useState({})

  const totalQuestions = sections.reduce((sum, s) => sum + s.questions.length, 0)
  const answeredCount = Object.keys(answers).length
  const progress = Math.round((answeredCount / totalQuestions) * 100)

  const calculateScore = () => {
    const totalMax = totalQuestions * 4
    const totalRaw = Object.values(answers).reduce((a, b) => a + b, 0)
    return Math.round((totalRaw / totalMax) * 100)
  }

  const handleSubmit = () => {
    if (answeredCount < totalQuestions) {
      // Fill unanswered with 0
      const filled = { ...answers }
      sections.forEach(s => s.questions.forEach(q => { if (!filled[q.id]) filled[q.id] = 0 }))
      setAnswers(filled)
    }
    setSubmitted(true)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white mb-2">{toolName}</h1>
        <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{description}</p>
      </div>

      {!submitted ? (
        <>
          {/* Progress bar */}
          <div className="rounded-2xl border p-4 mb-6 flex items-center gap-4" style={{ backgroundColor: CARD, borderColor: BORDER }}>
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-1.5">
                <span style={{ color: MUTED }}>{answeredCount} of {totalQuestions} questions answered</span>
                <span className="font-bold" style={{ color: accentColor }}>{progress}%</span>
              </div>
              <div className="h-2 rounded-full" style={{ backgroundColor: '#1A1A2E' }}>
                <div className="h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%`, backgroundColor: accentColor }} />
              </div>
            </div>
            <button onClick={handleSubmit}
              className="px-5 py-2.5 rounded-xl text-sm font-black flex-shrink-0 transition-all"
              style={{ backgroundColor: answeredCount === totalQuestions ? accentColor : '#1A1A2E', color: answeredCount === totalQuestions ? '#000' : MUTED }}>
              {answeredCount === totalQuestions ? 'Get Score' : `Score (${progress}%)`}
            </button>
          </div>

          {/* All sections — visible at once */}
          <div className="space-y-4">
            {sections.map((section, si) => {
              const isCollapsed = collapsed[si]
              const sectionAnswered = section.questions.filter(q => answers[q.id] !== undefined).length
              return (
                <div key={si} className="rounded-2xl border overflow-hidden" style={{ backgroundColor: CARD, borderColor: BORDER }}>
                  {/* Section header */}
                  <button onClick={() => setCollapsed(prev => ({ ...prev, [si]: !prev[si] }))}
                    className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors"
                    style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full text-xs font-black flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: sectionAnswered === section.questions.length ? accentColor + '20' : '#1A1A2E', color: sectionAnswered === section.questions.length ? accentColor : MUTED }}>
                        {sectionAnswered === section.questions.length ? '✓' : si + 1}
                      </span>
                      <span className="font-bold text-white">{section.label}</span>
                      <span className="text-xs" style={{ color: MUTED }}>{sectionAnswered}/{section.questions.length}</span>
                    </div>
                    {isCollapsed
                      ? <ChevronDown style={{ width: 16, height: 16, color: MUTED }} />
                      : <ChevronUp style={{ width: 16, height: 16, color: MUTED }} />}
                  </button>

                  {!isCollapsed && (
                    <div className="px-5 pb-5 space-y-5">
                      {section.questions.map((q, qi) => (
                        <div key={q.id} className="pt-4 border-t first:border-0 first:pt-0" style={{ borderColor: BORDER }}>
                          <p className="text-sm font-semibold text-white mb-3 leading-snug">
                            <span className="mr-2" style={{ color: MUTED }}>{qi + 1}.</span>{q.text}
                          </p>
                          <div className="space-y-2">
                            {(q.options || [
                              { label: 'Not implemented', value: 0 },
                              { label: 'In early stages / planning', value: 1 },
                              { label: 'Partially implemented', value: 2 },
                              { label: 'Mostly implemented', value: 3 },
                              { label: 'Fully implemented with evidence', value: 4 },
                            ]).map((opt, oi) => {
                              const selected = answers[q.id] === opt.value
                              return (
                                <label key={oi}
                                  className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all border"
                                  style={{
                                    backgroundColor: selected ? accentColor + '10' : 'transparent',
                                    borderColor: selected ? accentColor + '60' : BORDER,
                                  }}
                                  onClick={e => {
                                    e.preventDefault()
                                    setAnswers(prev => ({ ...prev, [q.id]: opt.value }))
                                  }}>
                                  <input type="radio" name={q.id} value={opt.value}
                                    checked={selected}
                                    readOnly
                                    className="sr-only" />
                                  <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                                    style={{ borderColor: selected ? accentColor : BORDER }}>
                                    {selected && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />}
                                  </div>
                                  <span className="text-sm" style={{ color: selected ? '#FFF' : MUTED }}>{opt.label}</span>
                                </label>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Bottom submit */}
          <div className="mt-8 text-center">
            <button onClick={handleSubmit}
              className="px-10 py-4 rounded-xl font-black text-base transition-all"
              style={{ backgroundColor: accentColor, color: '#000' }}>
              Calculate My Score
            </button>
            <p className="text-xs mt-3" style={{ color: MUTED }}>
              {answeredCount < totalQuestions && `${totalQuestions - answeredCount} unanswered questions will be scored as 0. `}
              Results are instant and free.
            </p>
          </div>
        </>
      ) : (
        <>
          <button onClick={() => { setSubmitted(false); setAnswers({}) }}
            className="mb-6 text-sm font-semibold flex items-center gap-2 transition-colors"
            style={{ color: MUTED }}>
            ← Retake Assessment
          </button>
          <ResultPanel
            score={calculateScore()}
            sections={sections}
            answers={answers}
            ctaUrl={ctaUrl}
            ctaLabel={ctaLabel}
            platform={platform}
          />
        </>
      )}
    </div>
  )
}