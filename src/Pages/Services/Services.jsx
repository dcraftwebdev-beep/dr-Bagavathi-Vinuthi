import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import CtaBand from '../../components/CtaBand/CtaBand.jsx'
import Specialties from '../Home/Components/Specialties/Specialties.jsx'
import usePageMeta from '../../lib/usePageMeta.js'

export default function Services() {
  usePageMeta(
    'Specialties | Dr. M. Bagavathi Vinuthi',
    'Female urology, kidney stones, recurrent UTIs, urogynecology and general urology care at MG Hospital, Thanjavur.',
  )

  return (
    <>
      <PageHeader
        label="Specialised care"
        title="Comprehensive urological care for men and women."
        text="Five areas of practice, with a dedicated focus on female urology and pelvic health."
        image={{
          src: '/images/banner-services-2000.webp',
          srcSet: '/images/banner-services-800.webp 800w, /images/banner-services-1000.webp 1000w, /images/banner-services-2000.webp 2000w',
          width: 2000,
          height: 750,
          alt: 'Doctor explaining a kidney model to a patient in a bright clinic',
        }}
      />
      <Specialties showLink={false} showHead={false} />
      <CtaBand
        title="Not sure which service you need?"
        text="Describe your symptoms and our team will guide you on the right next step."
      />
    </>
  )
}
