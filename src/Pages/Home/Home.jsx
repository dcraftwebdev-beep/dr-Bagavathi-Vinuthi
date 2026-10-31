import Hero from './Components/Hero/Hero.jsx'
import About from './Components/About/About.jsx'
import VideoSection from './Components/VideoSection/VideoSection.jsx'
import Specialties from './Components/Specialties/Specialties.jsx'
import Conditions from './Components/Conditions/Conditions.jsx'
import WhyChoose from './Components/WhyChoose/WhyChoose.jsx'
import Journey from './Components/Journey/Journey.jsx'
import Appointment from './Components/Appointment/Appointment.jsx'
import Insights from './Components/Insights/Insights.jsx'
import FAQ from './Components/FAQ/FAQ.jsx'
import usePageMeta from '../../lib/usePageMeta.js'

export default function Home() {
  usePageMeta(
    'Dr. M. Bagavathi Vinuthi | Urologist, Thanjavur',
    'Consultant Urologist and Urogynecologist (MS, MCh) at MG Hospital, Thanjavur. Kidney stones, recurrent UTIs, urinary incontinence and female pelvic health care.',
  )

  return (
    <>
      <Hero />
      <About />
      <VideoSection />
      <Specialties />
      <Conditions />
      <WhyChoose />
      <Journey />
      <Appointment />
      <Insights />
      <FAQ />
    </>
  )
}
