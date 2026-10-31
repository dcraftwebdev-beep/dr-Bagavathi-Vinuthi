import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import { Check } from 'lucide-react'
import Appointment from '../Home/Components/Appointment/Appointment.jsx'
import FAQ from '../Home/Components/FAQ/FAQ.jsx'
import usePageMeta from '../../lib/usePageMeta.js'
import { contactPage } from '../../data/details.js'
import { footer } from '../../data/site.js'
import styles from './Contact.module.css'

function ListCard({ title, items }) {
  return (
    <Reveal className={styles.card}>
      <h2 className={styles.cardTitle}>{title}</h2>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item}>
            <span className={styles.check} aria-hidden="true">
              <Check size={14} />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export default function Contact() {
  usePageMeta(
    'Book an Appointment | Dr. M. Bagavathi Vinuthi',
    'Request a consultation with Dr. M. Bagavathi Vinuthi at MG Hospital, Thanjavur. Our team will contact you to confirm availability.',
  )

  return (
    <>
      <PageHeader
        label="Book appointment"
        title={contactPage.title}
        text="Submit an enquiry and our team will contact you to confirm availability."
        image={{
          src: '/images/banner-services-2000.webp',
          srcSet: '/images/banner-services-800.webp 800w, /images/banner-services-1000.webp 1000w, /images/banner-services-2000.webp 2000w',
          width: 2000,
          height: 750,
          alt: 'Doctor explaining a kidney model to a patient in a bright clinic',
        }}
      />
      <div className={styles.spacer} />
      <Appointment showHead={false} />

      <section className={styles.info} aria-label="Contact details">
        <ul className={styles.contacts}>
          {footer.cards.map((card, i) => (
            <Reveal as="li" key={card.title} delay={i * 0.1} className={styles.contact}>
              <p className={styles.contactTitle}>{card.title}</p>
              {card.lines.map((line) => (
                <p key={line} className={styles.contactLine}>
                  {line}
                </p>
              ))}
            </Reveal>
          ))}
        </ul>

        <div className={styles.twoCol}>
          <ListCard title={contactPage.expectTitle} items={contactPage.expect} />
          <ListCard title={contactPage.bringTitle} items={contactPage.bring} />
        </div>
      </section>

      <FAQ />
    </>
  )
}
