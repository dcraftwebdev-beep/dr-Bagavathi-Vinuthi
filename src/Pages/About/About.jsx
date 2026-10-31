import { CalendarCheck, Check } from 'lucide-react'
import Button from '../../components/Button/Button.jsx'
import CtaBand from '../../components/CtaBand/CtaBand.jsx'
import DoctorPortrait from '../../components/DoctorPortrait/DoctorPortrait.jsx'
import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import SectionLabel from '../../components/SectionLabel/SectionLabel.jsx'
import AboutSection from '../Home/Components/About/About.jsx'
import usePageMeta from '../../lib/usePageMeta.js'
import { aboutPage } from '../../data/details.js'
import { doctor } from '../../data/site.js'
import styles from './About.module.css'

export default function About() {
  usePageMeta(
    'About Dr. M. Bagavathi Vinuthi | Urologist & Urogynecologist',
    'Care philosophy, qualifications and approach of Dr. M. Bagavathi Vinuthi, Consultant Urologist and Urogynecologist at MG Hospital, Thanjavur.',
  )

  return (
    <>
      <PageHeader
        label={aboutPage.philosophyLabel}
        title={aboutPage.philosophyTitle}
        text={aboutPage.philosophy[0]}
        image={{
          src: '/images/about-banner-2400.webp',
          srcSet: '/images/about-banner-800.webp 800w, /images/about-banner-1000.webp 1000w, /images/about-banner-2400.webp 2310w',
          width: 2310,
          height: 869,
          alt: 'Doctor in a white coat with a stethoscope smiling with arms crossed against a blue sky',
        }}
      />

      <section className={styles.philosophy} aria-label="Care philosophy">
        <Reveal className={styles.portrait}>
          <div className={styles.portraitImg}>
            <DoctorPortrait label={`Portrait of ${doctor.name}`} />
          </div>
          <p className={styles.glass}>
            <strong>{doctor.name}</strong>
            <span>{doctor.credentials}</span>
            <span>
              {doctor.role}, {doctor.hospital}
            </span>
          </p>
        </Reveal>
        <div className={styles.copy}>
          <Reveal as="p" className={styles.lead}>
            {aboutPage.philosophy[1]}
          </Reveal>
          <Reveal as="p" delay={0.1} className={styles.text}>
            {aboutPage.philosophy[2]}
          </Reveal>
          <Reveal delay={0.2}>
            <Button variant="green" to="/contact" icon={<CalendarCheck size={16} aria-hidden="true" />}>
              Book an Appointment
            </Button>
          </Reveal>
        </div>
      </section>

      <AboutSection />

      <section className={styles.credentials} aria-labelledby="credentials-title">
        <div className={styles.inner}>
          <div className={styles.head}>
            <SectionLabel>{aboutPage.credentialsLabel}</SectionLabel>
            <Reveal as="h2" id="credentials-title" className={styles.heading}>
              {aboutPage.credentialsTitle}
            </Reveal>
          </div>
          <div className={styles.panel}>
            {[aboutPage.education, aboutPage.practice].map((block, i) => (
              <Reveal key={block.title} delay={i * 0.1} className={styles.card}>
                <h3 className={styles.cardTitle}>{block.title}</h3>
                <p className={styles.cardText}>{block.text}</p>
                <ul className={styles.items}>
                  {block.items.map((item) => (
                    <li key={item}>
                      <span className={styles.check} aria-hidden="true">
                        <Check size={14} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.approach} aria-labelledby="approach-title">
        <div className={styles.inner}>
          <div className={styles.head}>
            <SectionLabel>{aboutPage.approachLabel}</SectionLabel>
            <Reveal as="h2" id="approach-title" className={styles.heading}>
              {aboutPage.approachTitle}
            </Reveal>
          </div>
          <ul className={styles.steps}>
            {aboutPage.approach.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.1} className={styles.step}>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Book a consultation with Dr. M. Bagavathi Vinuthi" text="Every patient deserves to be heard, understood and treated with dignity." />
    </>
  )
}
