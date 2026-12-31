import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { CheckCircle2, MapPin, TriangleAlert } from 'lucide-react'
import Button from '../../../../components/Button/Button.jsx'
import DoctorPortrait from '../../../../components/DoctorPortrait/DoctorPortrait.jsx'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import SectionLabel from '../../../../components/SectionLabel/SectionLabel.jsx'
import { appointment, doctor } from '../../../../data/site.js'
import { submitAppointment } from '../../../../lib/submitAppointment.js'
import styles from './Appointment.module.css'

const empty = { name: '', email: '', phone: '', time: '', message: '', botcheck: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  const digits = values.phone.replace(/[\s()+-]/g, '')
  if (!/^\d{10,13}$/.test(digits)) errors.phone = 'Please enter a valid phone number.'
  if (!values.time) errors.time = 'Please choose a preferred time.'
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default function Appointment({ showHead = true }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const update = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0]
      document.getElementById(`appt-${first}`)?.focus()
      return
    }

    setStatus('sending')
    try {
      await submitAppointment(values)
      setStatus('success')
      setValues(empty)
    } catch {
      setStatus('error')
    }
  }

  const fieldProps = (name) => ({
    id: `appt-${name}`,
    name,
    value: values[name],
    onChange: update,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `appt-${name}-error` : undefined,
    className: `${styles.input} ${errors[name] ? styles.invalid : ''}`,
  })

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.container}>
        {showHead ? (
        <div className={styles.head}>
          <SectionLabel>{appointment.label}</SectionLabel>
          <Reveal as="h2" id="contact-title" className={styles.heading}>
            {appointment.title}
          </Reveal>
        </div>
        ) : (
          <h2 id="contact-title" className="srOnly">
            {appointment.title}
          </h2>
        )}

        <div className={styles.content}>
          <Reveal className={styles.visual}>
            <div className={styles.visualBg} aria-hidden="true" />
            <div className={styles.visualPortrait}>
              <DoctorPortrait label={`Portrait of ${doctor.name}`} />
            </div>
            <div className={styles.visualCard}>
              <p className={styles.visualText}>{appointment.intro}</p>
              <p className={styles.place}>
                <MapPin size={18} aria-hidden="true" />
                <span>
                  {doctor.hospital}, {doctor.location}
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className={styles.formWrap}>
            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <div className={styles.formCard}>
                <div className={styles.profile}>
                  <span className={styles.avatar}>
                    <DoctorPortrait crop />
                  </span>
                  <div>
                    <p className={styles.profileName}>{appointment.formTitle}</p>
                    <p className={styles.profileSub}>
                      {doctor.credentials} · {doctor.role}
                    </p>
                    <p className={styles.profileSub}>
                      {doctor.hospital}, {doctor.location}
                    </p>
                  </div>
                </div>

                <p className={styles.note}>
                  <strong>{appointment.formSub}.</strong> {appointment.formNote}
                </p>

                <AnimatePresence mode="wait" initial={false}>
                  {status === 'success' ? (
                    <m.div
                      key="done"
                      className={styles.success}
                      role="status"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <CheckCircle2 size={40} aria-hidden="true" />
                      <p className={styles.successTitle}>{appointment.successTitle}</p>
                      <p>{appointment.successText}</p>
                      <Button variant="green" onClick={() => setStatus('idle')}>
                        Send another enquiry
                      </Button>
                    </m.div>
                  ) : (
                    <m.div
                      key="fields"
                      className={styles.fields}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* Hidden from people. Spam bots fill it and the server drops the message. */}
                      <input
                        type="text"
                        name="botcheck"
                        value={values.botcheck}
                        onChange={update}
                        className={styles.trap}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                      />
                      <div className={styles.row}>
                        <Field id="appt-name" label="Full name" error={errors.name}>
                          <input type="text" autoComplete="name" {...fieldProps('name')} />
                        </Field>
                        <Field id="appt-email" label="Email address" error={errors.email}>
                          <input type="email" autoComplete="email" {...fieldProps('email')} />
                        </Field>
                      </div>
                      <div className={styles.row}>
                        <Field id="appt-phone" label="Phone number" error={errors.phone}>
                          <input type="tel" autoComplete="tel" inputMode="tel" {...fieldProps('phone')} />
                        </Field>
                        <Field id="appt-time" label="Preferred time" error={errors.time}>
                          <select {...fieldProps('time')}>
                            <option value="">Choose a time</option>
                            {appointment.times.map((time) => (
                              <option key={time} value={time}>
                                {time}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                      <Field id="appt-message" label="Anything you’d like us to know beforehand?">
                        <textarea rows={3} {...fieldProps('message')} />
                      </Field>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>

              {status !== 'success' ? (
                <>
                  {status === 'error' ? (
                    <p className={styles.formError} role="alert">
                      Something went wrong while sending your enquiry. Please try again.
                    </p>
                  ) : null}
                  <Button variant="green" type="submit" full disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending...' : appointment.submit}
                  </Button>
                </>
              ) : null}

              <p className={styles.urgent}>
                <TriangleAlert size={18} aria-hidden="true" />
                <span>{appointment.urgent}</span>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
