import { useState } from 'react'
import { ArrowUpRight, Instagram, Mail, MapPin } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', event: '', date: '', message: '' })
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Photography enquiry — ${form.event || 'New event'}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nEvent: ${form.event}\nDate: ${form.date}\n\n${form.message}`)
    window.location.href = `mailto:hello@yourstudio.com?subject=${subject}&body=${body}`
  }
  return (
    <section className="contact section-pad" id="contact">
      <div className="contact-intro">
        <p className="eyebrow">YOUR STORY STARTS HERE</p>
        <h2>Let's make<br /><em>something timeless.</em></h2>
        <p>Tell us a little about your plans. We'd love to hear what you're dreaming up.</p>
        <div className="contact-meta"><span><Mail size={16} /> hello@yourstudio.com</span><span><MapPin size={16} /> India · Worldwide</span><span><Instagram size={16} /> @yourstudio</span></div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <label>Your name<input required name="name" value={form.name} onChange={update} placeholder="How should we call you?" /></label>
        <label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" /></label>
        <div className="form-row">
          <label>Type of event<select name="event" value={form.event} onChange={update}><option value="">Choose an event</option><option>Wedding</option><option>Pre-wedding</option><option>Engagement</option><option>Birthday / Celebration</option><option>Corporate event</option><option>Portrait session</option><option>Other</option></select></label>
          <label>Event date<input type="date" name="date" value={form.date} onChange={update} /></label>
        </div>
        <label>Tell us more<textarea name="message" rows="3" value={form.message} onChange={update} placeholder="Location, plans, or anything you'd like us to know..." /></label>
        <button className="submit-btn" type="submit">Send an enquiry <ArrowUpRight size={18} /></button>
        <small className="form-hint">This opens your email app with the enquiry details. Update the studio email before publishing.</small>
      </form>
    </section>
  )
}
