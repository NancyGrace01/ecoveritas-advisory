/**
 * ESGPulseLayout.jsx — Shared layout for all Ecoveritas assessment tools
 * ESGPulse-style: left questions + right sticky live score panel
 * Place in: src/components/ui/ESGPulseLayout.jsx
 */
import { useState } from 'react'
import { ExternalLink, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const EMERALD = '#2ECC71'
const BG      = '#0A0A0F'
const CARD    = '#111118'
const CARD2   = '#1A1A24'
const BORDER  = '#1E1E2E'
const MUTED   = '#8892A4'
const WHITE   = '#FFFFFF'

const SCALE_VALUES = [0, 25, 50, 75, 100]
const SCALE_KEYS   = ['no', 'planning', 'partial', 'mostly', 'yes']

function getMaturityKey(score) {
  if (score >= 80) return 'leader'
  if (score >= 60) return 'advanced'
  if (score >= 40) return 'developing'
  if (score >= 20) return 'initial'
  return 'laggard'
}

const MATURITY_COLORS = {
  leader:    EMERALD,
  advanced:  '#1ABC9C',
  developing:'#F59E0B',
  initial:   '#E67E22',
  laggard:   '#EF4444',
}

/**
 * Props:
 *   toolName    — string
 *   description — string
 *   sections    — [{ key, label, weight, icon: LucideComponent, color, questions: string[] }]
 *   ctaUrl      — string
 *   ctaLabel    — string
 *   platform    — string
 *   accentColor — optional hex
 *   logoIcon    — LucideComponent for header
 */
export default function ESGPulseLayout({
  toolName,
  description,
  sections,
  ctaUrl,
  ctaLabel = 'Start Free Trial',
  platform = 'Ecoveritas',
  accentColor = EMERALD,
  logoIcon: LogoIcon,
  toolSlug = null,
}) {
  const [answers,   setAnswers]   = useState({})
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()
  const { t } = useTranslation()

  function handleLaunch() {
    navigate(ctaUrl)
  }

  const TOTAL_Q = sections.reduce((s, sec) => s + sec.questions.length, 0)
  const answered = Object.keys(answers).length
  const progress = Math.round((answered / TOTAL_Q) * 100)

  const sectionScores = sections.map(sec => {
    const vals = sec.questions.map((_, qi) => answers[`${sec.key}_${qi}`] ?? null).filter(v => v !== null)
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0
    return { ...sec, score: Math.round(avg), answered: vals.length }
  })

  const totalScore = Math.round(
    sectionScores.reduce((sum, s) => sum + s.score * (s.weight || 1 / sections.length), 0)
  )

  const maturityKey = getMaturityKey(totalScore)
  const maturityColor = MATURITY_COLORS[maturityKey]

  const setAnswer = (secKey, qi, value) => {
    setAnswers(prev => ({ ...prev, [`${secKey}_${qi}`]: value }))
  }

  const reset = () => { setAnswers({}); setSubmitted(false) }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: accentColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {LogoIcon && <LogoIcon style={{ width: 18, height: 18, color: '#000' }} />}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: WHITE }}>{toolName.toUpperCase()}</div>
          <div style={{ fontSize: 10, color: MUTED, letterSpacing: '0.1em' }}>ECOVERITAS ADVISORY</div>
        </div>
      </div>

      {/* Placeholder body — client requested (Jul 2026) that this shared
          layout (used by IFRS Readiness + all 5 EcoGap tools) stop taking
          users through the question flow and out to Ecoreporting / EcoGap
          ahead of incubation submission. The full interactive flow below
          is preserved behind `{false && (...)}` so it's one flip away
          from being reinstated if the client wants it back. */}
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{
          width: 56, height: 56, borderRadius: 14, backgroundColor: accentColor + '20',
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
        }}>
          {LogoIcon && <LogoIcon style={{ width: 26, height: 26, color: accentColor }} />}
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 900, color: WHITE, margin: '0 0 12px' }}>{toolName}</h1>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px',
          borderRadius: 999, backgroundColor: CARD, border: `1px solid ${BORDER}`, marginBottom: 16,
        }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: accentColor }} />
          <span style={{ fontSize: 14, fontWeight: 700, color: WHITE }}>{t('pulse.waiting_integration', { platform })}</span>
        </div>
        <p style={{ color: MUTED, fontSize: 14, lineHeight: 1.6, margin: 0 }}>{description}</p>
        <button
          onClick={handleLaunch}
          style={{
            marginTop: 24,
            padding: '14px 32px',
            borderRadius: 12,
            background: `linear-gradient(135deg, ${accentColor}, ${accentColor}CC)`,
            border: 'none',
            color: '#000',
            fontSize: 15,
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          {ctaLabel || t('pulse.start_free_trial')}
        </button>
      </div>

      {false && (
      <>
      <div style={{ display: 'flex', maxWidth: 1400, margin: '0 auto' }}>

        {/* Left: questions */}
        <div style={{ flex: 1, padding: '32px 40px', minWidth: 0 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: WHITE, margin: '0 0 6px' }}>{toolName}</h1>
          <p style={{ color: MUTED, fontSize: 14, margin: '0 0 28px', lineHeight: 1.6 }}>{description}</p>

          {sections.map(sec => {
            const Icon = sec.icon
            const secAnswered = sec.questions.filter((_, qi) => answers[`${sec.key}_${qi}`] !== undefined).length
            return (
              <div key={sec.key} style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 24, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: sec.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {Icon && <Icon style={{ width: 18, height: 18, color: sec.color }} />}
                    </div>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: WHITE }}>{sec.label}</div>
                      {sec.weight && <div style={{ fontSize: 12, color: MUTED }}>{Math.round(sec.weight * 100)}% {t('common.of_total_score')}</div>}
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: MUTED }}>{secAnswered}/{sec.questions.length} {t('common.answered')}</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {sec.questions.map((q, qi) => {
                    const selected = answers[`${sec.key}_${qi}`]
                    return (
                      <div key={qi}>
                        <div style={{ fontSize: 14, color: WHITE, marginBottom: 10, lineHeight: 1.5 }}>
                          <span style={{ color: MUTED, marginRight: 8 }}>{qi + 1}.</span>{q}
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                          {SCALE_VALUES.map((val, si) => (
                            <button key={val}
                              onClick={() => setAnswer(sec.key, qi, val)}
                              style={{
                                flex: 1, padding: '10px 4px', borderRadius: 8, fontSize: 13,
                                border: `1px solid ${selected === val ? sec.color : BORDER}`,
                                backgroundColor: selected === val ? sec.color + '20' : CARD2,
                                color: selected === val ? sec.color : MUTED,
                                fontWeight: selected === val ? 700 : 400,
                                cursor: 'pointer', transition: 'all 0.15s',
                              }}>
                              {t(`esg_tool.tool.scale.${SCALE_KEYS[si]}`)}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button onClick={() => setSubmitted(true)}
              style={{
                flex: 1, padding: '16px 24px', borderRadius: 12,
                background: `linear-gradient(135deg, ${accentColor}, ${accentColor}CC)`,
                border: 'none', color: '#000', fontSize: 15, fontWeight: 800, cursor: 'pointer',
              }}>
              {t('pulse.calculate_score')}
            </button>
            <button onClick={reset}
              style={{ padding: '16px 18px', borderRadius: 12, backgroundColor: CARD2, border: `1px solid ${BORDER}`, cursor: 'pointer' }}>
              <RefreshCw style={{ width: 18, height: 18, color: MUTED }} />
            </button>
          </div>
        </div>

        {/* Right: sticky score panel */}
        <div style={{ width: 340, flexShrink: 0, padding: '32px 24px 32px 0' }}>
          <div style={{ position: 'sticky', top: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Progress */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontWeight: 700, color: WHITE, fontSize: 15 }}>{t('common.progress')}</span>
                <span style={{ color: MUTED, fontSize: 13 }}>{answered}/{TOTAL_Q}</span>
              </div>
              <div style={{ height: 6, backgroundColor: CARD2, borderRadius: 3, marginBottom: 6 }}>
                <div style={{ height: 6, width: `${progress}%`, backgroundColor: accentColor, borderRadius: 3, transition: 'width 0.3s' }} />
              </div>
              <div style={{ fontSize: 12, color: MUTED }}>{progress}% {t('common.complete')}</div>
            </div>

            {/* Score */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ fontWeight: 700, color: WHITE, fontSize: 15, marginBottom: 14 }}>{t('common.your_score')}</div>
              <div style={{ background: 'linear-gradient(135deg, #1a0a2e, #0a1a2e)', borderRadius: 14, padding: '24px 20px', textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 56, fontWeight: 900, color: WHITE, lineHeight: 1 }}>{totalScore}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: maturityColor, margin: '8px 0 6px' }}>{t(`esg_tool.tool.maturity.${maturityKey}.label`)}</div>
                <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.5 }}>{t(`esg_tool.tool.maturity.${maturityKey}.desc`)}</div>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: WHITE, marginBottom: 12 }}>{t('common.your_score')}</div>
                {sectionScores.map(s => (
                  <div key={s.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: s.color }} />
                      <span style={{ fontSize: 13, color: WHITE }}>{s.label}</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: s.answered > 0 ? s.color : MUTED }}>{s.score}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{ backgroundColor: CARD, borderRadius: 16, border: `1px solid ${BORDER}`, padding: 20 }}>
              <div style={{ fontSize: 13, color: MUTED, marginBottom: 14, lineHeight: 1.6 }}>
                {t('pulse.track_improve', { platform })}
              </div>
              <a href={ctaUrl} target="_blank" rel="noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  padding: '13px 0', borderRadius: 10,
                  background: `linear-gradient(135deg, ${accentColor}, ${accentColor}CC)`,
                  color: '#000', fontWeight: 800, fontSize: 14, textDecoration: 'none',
                }}>
                {ctaLabel || t('pulse.start_free_trial')} <ExternalLink style={{ width: 14, height: 14 }} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Result modal */}
      {submitted && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ backgroundColor: CARD, border: `1px solid ${BORDER}`, borderRadius: 24, padding: 40, maxWidth: 520, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 64, fontWeight: 900, color: maturityColor, marginBottom: 4 }}>{totalScore}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: maturityColor, marginBottom: 8 }}>{t(`esg_tool.tool.maturity.${maturityKey}.label`)}</div>
            <div style={{ fontSize: 14, color: MUTED, marginBottom: 24, lineHeight: 1.6 }}>{t(`esg_tool.tool.maturity.${maturityKey}.desc`)}</div>
            <div style={{ backgroundColor: CARD2, borderRadius: 14, padding: 20, marginBottom: 24 }}>
              {sectionScores.map(s => (
                <div key={s.key} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: WHITE, fontWeight: 600 }}>{s.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.score}%</span>
                  </div>
                  <div style={{ height: 6, backgroundColor: '#374151', borderRadius: 3 }}>
                    <div style={{ height: 6, width: `${s.score}%`, backgroundColor: s.color, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>
            <a href={ctaUrl} target="_blank" rel="noreferrer"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                padding: '15px 0', borderRadius: 12, marginBottom: 12,
                background: `linear-gradient(135deg, ${accentColor}, ${accentColor}CC)`,
                color: '#000', fontWeight: 800, fontSize: 15, textDecoration: 'none',
              }}>
              {ctaLabel || t('pulse.start_free_trial')} <ExternalLink style={{ width: 15, height: 15 }} />
            </a>
            <button onClick={() => setSubmitted(false)}
              style={{ fontSize: 13, color: MUTED, background: 'none', border: 'none', cursor: 'pointer' }}>
              {t('pulse.back_to_assessment')}
            </button>
          </div>
        </div>
      )}
      </>
      )}
    </div>
  )
}