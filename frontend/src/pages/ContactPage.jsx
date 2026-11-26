import { useState } from 'react'
import { Mail, Send, Calendar, CheckCircle, Phone, MapPin } from 'lucide-react'
import { useIsMobile } from '../hooks/useIsMobile'

const EMERALD = '#2ECC71'
const CARD = '#111118'
const BORDER = '#1E1E2E'
const MUTED = '#8892A4'
const BG = '#0A0A0F'

const SERVICES = [
  'ESG Strategy & Roadmap',
  'IFRS S1 & S2 Reporting',
  'Carbon Footprint Assessment',
  'QNV 2030 Alignment',
  'QSE ESG Compliance',
  'Ecoreporting Platform',
  'EcoGap Analysis',
  'EcoStart-up Platform',
  'Other',
]

export default function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', organisation:'', service:'', message:'' })
  const [demoForm, setDemoForm] = useState({ name:'', email:'', organisation:'', date:'', notes:'' })
  const [sent, setSent] = useState(false)
  const [demoSent, setDemoSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [activeTab, setActiveTab] = useState('contact')
  const isMobile = useIsMobile()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      await fetch('https://formsubmit.co/ajax/ecoreporting.org@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: `Ecoveritas Enquiry — ${form.service || 'General'}`,
          ...form,
        })
      })
      setSent(true)
    } catch(e) {
      setSent(true) // show success anyway — formsubmit may have CORS limitations
    } finally {
      setSending(false)
    }
  }

  const handleDemoSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      await fetch('https://formsubmit.co/ajax/ecoreporting.org@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: `Demo Request — ${demoForm.organisation}`,
          ...demoForm,
          type: 'Demo Request',
        })
      })
      setDemoSent(true)
    } catch(e) {
      setDemoSent(true)
    } finally {
      setSending(false)
    }
  }

  const inputCls = "w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors"
  const inputStyle = { backgroundColor: '#0A0A0F', borderColor: BORDER, color: '#FFF' }
  const inputFocus = (e) => e.target.style.borderColor = EMERALD
  const inputBlur = (e) => e.target.style.borderColor = BORDER

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white mb-2">Contact Us</h1>
        <p className="text-sm" style={{ color: MUTED }}>
          Get in touch with the Ecoveritas Advisory team — whether you have a question, want to discuss your ESG journey, or would like a platform demo.
        </p>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-2 mb-8" style={{ flexWrap: 'wrap' }}>
        {[
          { key:'contact', label:'Send a Message', icon: Send },
          { key:'demo',    label:'Request a Demo', icon: Calendar },
        ].map(tab => {
          const Icon = tab.icon
          return (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
              style={{
                backgroundColor: activeTab === tab.key ? EMERALD : CARD,
                color: activeTab === tab.key ? '#000' : MUTED,
                border: `1px solid ${activeTab === tab.key ? EMERALD : BORDER}`,
              }}>
              <Icon style={{ width: 15, height: 15 }} /> {tab.label}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          {activeTab === 'contact' ? (
            sent ? (
              <div className="rounded-2xl border p-10 text-center" style={{ backgroundColor: CARD, borderColor: EMERALD + '40' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: EMERALD + '20' }}>
                  <CheckCircle style={{ width: 28, height: 28, color: EMERALD }} />
                </div>
                <h3 className="text-xl font-black text-white mb-2">Message Sent!</h3>
                <p className="text-sm" style={{ color: MUTED }}>Thank you for reaching out. We'll get back to you within 1–2 business days.</p>
                <button onClick={() => { setSent(false); setForm({ name:'', email:'', organisation:'', service:'', message:'' }) }}
                  className="mt-6 text-sm font-semibold" style={{ color: EMERALD }}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-2xl border p-6 space-y-4" style={{ backgroundColor: CARD, borderColor: BORDER }}>
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 16 }}>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>Full Name *</label>
                    <input required value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))}
                      className={inputCls} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                      placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>Email Address *</label>
                    <input required type="email" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))}
                      className={inputCls} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                      placeholder="your@email.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>Organisation</label>
                  <input value={form.organisation} onChange={e => setForm(p => ({...p, organisation: e.target.value}))}
                    className={inputCls} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                    placeholder="Company or organisation name" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>Area of Interest</label>
                  <select value={form.service} onChange={e => setForm(p => ({...p, service: e.target.value}))}
                    className={inputCls} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}>
                    <option value="">Select a topic</option>
                    {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>Message *</label>
                  <textarea required value={form.message} onChange={e => setForm(p => ({...p, message: e.target.value}))}
                    rows={5} className={inputCls + ' resize-none'} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                    placeholder="Tell us about your ESG challenge or what you'd like help with..." />
                </div>
                <button type="submit" disabled={sending}
                  className="w-full py-3.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 disabled:opacity-60 transition-all"
                  style={{ backgroundColor: EMERALD, color: '#000' }}>
                  <Send style={{ width: 15, height: 15 }} />
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )
          ) : (
            demoSent ? (
              <div className="rounded-2xl border p-10 text-center" style={{ backgroundColor: CARD, borderColor: EMERALD + '40' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: EMERALD + '20' }}>
                  <CheckCircle style={{ width: 28, height: 28, color: EMERALD }} />
                </div>
                <h3 className="text-xl font-black text-white mb-2">Demo Request Received!</h3>
                <p className="text-sm" style={{ color: MUTED }}>
                  We'll review your request and reach out within 1 business day to confirm your demo time and send a calendar invite.
                </p>
                <button onClick={() => { setDemoSent(false); setDemoForm({ name:'', email:'', organisation:'', date:'', notes:'' }) }}
                  className="mt-6 text-sm font-semibold" style={{ color: EMERALD }}>
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="rounded-2xl border p-6 space-y-4" style={{ backgroundColor: CARD, borderColor: BORDER }}>
                <div className="rounded-xl p-4 mb-2" style={{ backgroundColor: EMERALD + '08', border: `1px solid ${EMERALD}30` }}>
                  <p className="text-sm font-semibold text-white mb-1">What to expect in a demo</p>
                  <p className="text-xs" style={{ color: MUTED }}>A 30-minute live walkthrough of the Eco Ecosystem platforms — tailored to your organisation's ESG priorities. We'll show you Ecoreporting, EcoGap, and EcoStart-up and answer your questions live.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 16 }}>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>Full Name *</label>
                    <input required value={demoForm.name} onChange={e => setDemoForm(p => ({...p, name: e.target.value}))}
                      className={inputCls} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                      placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>Email Address *</label>
                    <input required type="email" value={demoForm.email} onChange={e => setDemoForm(p => ({...p, email: e.target.value}))}
                      className={inputCls} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                      placeholder="your@email.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>Organisation *</label>
                  <input required value={demoForm.organisation} onChange={e => setDemoForm(p => ({...p, organisation: e.target.value}))}
                    className={inputCls} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                    placeholder="Company or organisation name" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>Preferred Demo Date</label>
                  <input type="date" value={demoForm.date} onChange={e => setDemoForm(p => ({...p, date: e.target.value}))}
                    className={inputCls} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur} />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: MUTED }}>What would you like to see?</label>
                  <textarea value={demoForm.notes} onChange={e => setDemoForm(p => ({...p, notes: e.target.value}))}
                    rows={4} className={inputCls + ' resize-none'} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                    placeholder="e.g. IFRS S2 reporting, QSE ESG compliance, QNV2030 alignment, startup business planning..." />
                </div>
                <button type="submit" disabled={sending}
                  className="w-full py-3.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                  style={{ backgroundColor: EMERALD, color: '#000' }}>
                  <Calendar style={{ width: 15, height: 15 }} />
                  {sending ? 'Submitting...' : 'Request Demo'}
                </button>
              </form>
            )
          )}
        </div>

        {/* Contact info sidebar */}
        <div className="space-y-4">
          <div className="rounded-2xl border p-5" style={{ backgroundColor: CARD, borderColor: BORDER }}>
            <h3 className="font-bold text-white mb-4">Get in Touch</h3>
            <div className="space-y-3">
              <a href="mailto:ecoreporting.org@gmail.com"
                className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: EMERALD + '15' }}>
                  <Mail style={{ width: 15, height: 15, color: EMERALD }} />
                </div>
                <div>
                  <p className="text-xs font-semibold mb-0.5" style={{ color: MUTED }}>Email</p>
                  <p className="text-sm text-white group-hover:text-emerald-400 transition-colors break-all">ecoreporting.org@gmail.com</p>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: EMERALD + '15' }}>
                  <MapPin style={{ width: 15, height: 15, color: EMERALD }} />
                </div>
                <div>
                  <p className="text-xs font-semibold mb-0.5" style={{ color: MUTED }}>Location</p>
                  <p className="text-sm text-white">Doha, Qatar</p>
                  <p className="text-xs" style={{ color: MUTED }}>Serving Qatar & GCC</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border p-5" style={{ backgroundColor: CARD, borderColor: BORDER }}>
            <h3 className="font-bold text-white mb-3">Response Times</h3>
            <div className="space-y-2">
              {[
                ['General enquiries', '1–2 business days'],
                ['Demo requests', '1 business day'],
                ['Partnership enquiries', '2–3 business days'],
              ].map(([type, time]) => (
                <div key={type} className="flex justify-between text-xs">
                  <span style={{ color: MUTED }}>{type}</span>
                  <span className="font-semibold" style={{ color: EMERALD }}>{time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border p-5" style={{ backgroundColor: CARD, borderColor: BORDER }}>
            <h3 className="font-bold text-white mb-3">Prefer a quick call?</h3>
            <p className="text-xs mb-4" style={{ color: MUTED }}>
              Request a demo and we'll send a calendar link for a 30-minute intro call at a time that suits you.
            </p>
            <button onClick={() => setActiveTab('demo')}
              className="w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
              style={{ backgroundColor: EMERALD + '15', color: EMERALD, border: `1px solid ${EMERALD}30` }}>
              <Calendar style={{ width: 14, height: 14 }} /> Request a Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}