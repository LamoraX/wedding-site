import { useState } from 'react'
import { motion } from 'framer-motion'
import ThankYou from './ThankYou.jsx'

const GOOGLE_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLScKbcf0Ew-witK5o1EiwzjdTTphVarnNOEl6KWw2vBkypNkuA/formResponse'

const ENTRY_IDS = {
  name: 'entry.352192675',
  phone: 'entry.1120717546',
  attending: 'entry.1840267451',
  guests: 'entry.1475592292',
  message: 'entry.944578667',
}

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const [form, setForm] = useState({
    name: '',
    phone: '',
    attending: 'Joyfully Accepts',
    guests: '1',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (sending) return

    const name = form.name.trim()
    const phone = form.phone.trim()
    const message = form.message.trim()

    if (name.length < 3) {
      alert('Please enter your full name.')
      return
    }

    if (!/^\d{10}$/.test(phone)) {
      alert('Please enter a valid 10-digit mobile number.')
      return
    }

    if (
      !['Joyfully Accepts', 'Regretfully Declines'].includes(form.attending)
    ) {
      alert('Please choose whether you will attend.')
      return
    }

    if (
      form.attending === 'Joyfully Accepts' &&
      !['1', '2'].includes(form.guests)
    ) {
      alert('Please select the number of attendees.')
      return
    }

    setSending(true)

    const body = new URLSearchParams()

    body.append(ENTRY_IDS.name, name)
    body.append(ENTRY_IDS.phone, phone)
    body.append(ENTRY_IDS.attending, form.attending)
    body.append(
      ENTRY_IDS.guests,
      form.attending === 'Joyfully Accepts'
        ? form.guests
        : '1'
    )
    body.append(ENTRY_IDS.message, message)

    try {
      // Google Forms doesn't return CORS headers,
      // so the response is opaque.
      await fetch(GOOGLE_FORM_ACTION, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body,
      })
    } catch (err) {
      console.error('RSVP submission error', err)
    } finally {
      setSending(false)
      setSubmitted(true)
    }
  }

  if (submitted) {
    return <ThankYou name={form.name.trim()} />
  }

  return (
    <section id="rsvp" className="bg-maroondeep px-6 py-24">
      <div className="max-w-md mx-auto text-center mb-10">
        <p className="font-body uppercase tracking-widest2 text-xs text-goldlight mb-3">
          Kindly Respond
        </p>

        <h2 className="font-display text-4xl sm:text-5xl text-ivory">
          RSVP for Reception
        </h2>

        <p className="font-body text-ivory/60 mt-4 text-sm">
          We'd love to know if you can join us.
        </p>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        onSubmit={handleSubmit}
        className="max-w-md mx-auto gold-frame bg-ivory px-7 py-9 sm:px-10 sm:py-10 space-y-6"
      >
        <div>
          <label
            htmlFor="name"
            className="block font-body uppercase tracking-widest2 text-[10px] text-ink/50 mb-2"
          >
            Full Name
          </label>

          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-ink/25 py-2 font-body text-ink focus:border-maroon transition-colors"
            placeholder="Bhaskaran Koya Thekkparambil"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block font-body uppercase tracking-widest2 text-[10px] text-ink/50 mb-2"
          >
            Mobile Number
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            required
            inputMode="numeric"
            maxLength={10}
            value={form.phone}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '')
              setForm({ ...form, phone: value })
            }}
            className="w-full bg-transparent border-b border-ink/25 py-2 font-body text-ink focus:border-maroon transition-colors"
            placeholder="9876543210"
          />
        </div>

        <div>
          <label
            htmlFor="attending"
            className="block font-body uppercase tracking-widest2 text-[10px] text-ink/50 mb-2"
          >
            Will you attend?
          </label>

          <select
            id="attending"
            name="attending"
            value={form.attending}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-ink/25 py-2 font-body text-ink focus:border-maroon transition-colors"
          >
            <option>Joyfully Accepts</option>
            <option>Regretfully Declines</option>
          </select>
        </div>

        {form.attending === 'Joyfully Accepts' && (
          <div>
            <label
              htmlFor="guests"
              className="block font-body uppercase tracking-widest2 text-[10px] text-ink/50 mb-2"
            >
              Number of Attendees
            </label>

            <select
              id="guests"
              name="guests"
              value={form.guests}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-ink/25 py-2 font-body text-ink focus:border-maroon transition-colors"
            >
              <option value="1">1 (Myself)</option>
              <option value="2">2 (Myself + One Guest)</option>
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor="message"
            className="block font-body uppercase tracking-widest2 text-[10px] text-ink/50 mb-2"
          >
            A Message for the Couple
          </label>

          <textarea
            id="message"
            name="message"
            rows="3"
            value={form.message}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-ink/25 py-2 font-body text-ink focus:border-maroon transition-colors resize-none"
            placeholder="Optional"
          />
        </div>

        <button
          type="submit"
          disabled={sending}
          className="w-full bg-maroon text-goldlight font-body uppercase tracking-widest2 text-xs py-4 hover:bg-maroondeep transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {sending ? 'Sending…' : 'Send RSVP'}
        </button>
      </motion.form>
    </section>
  )
}
