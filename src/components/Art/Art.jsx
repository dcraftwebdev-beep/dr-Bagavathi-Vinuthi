import styles from './Art.module.css'

// Photos from Pexels (free licence), stored as WebP in public/images.
const photos = {
  bladder: 'Doctor smiling while speaking with a patient',
  stone: 'Anatomical model of the torso showing internal organs',
  infection: 'Laboratory test tubes in a rack',
  pelvic: 'Woman stretching in a bright room',
  kidneys: 'Transparent anatomy models of the human body',
  frequency: 'Alarm clock beside a bed at night',
  leakage: 'Water being poured into a glass',
  consult: 'Doctor reviewing notes with a patient',
  evaluate: 'Healthcare worker holding a blood sample tube',
  plan: 'Doctor smiling while reviewing a tablet',
  followup: 'Doctor listening attentively at a desk',
  'spec-female': 'Woman with a highlighted bladder and a drip symbol showing urinary leakage',
  'spec-stone': 'Person with back pain beside an illustration of a kidney stone',
  'spec-uti': 'Illustration of the urinary tract and bacteria beside a woman with abdominal pain',
  'spec-uro': 'Smiling woman with a highlighted bladder illustration behind her',
  'spec-general': 'Smiling man in a urology clinic with a highlighted bladder illustration',
  'cond-frequency': 'Woman sitting on a bed holding her lower abdomen',
  'cond-leakage': 'Woman holding her pelvic area with the bladder and kidneys highlighted',
  'cond-infection': 'Illustration of the urinary tract and bacteria beside a woman with abdominal pain',
  'cond-stone': 'Person with back pain beside an illustration of a kidney stone',
}

export default function Art({ name, className = '', priority = false }) {
  const key = photos[name] ? name : 'kidneys'

  return (
    <div className={`${styles.art} ${/^(cond|spec)-/.test(key) ? styles.plain : ''} ${className}`}>
      <img
        className={styles.img}
        src={`/images/${key}-1200.webp`}
        srcSet={`/images/${key}-640.webp 640w, /images/${key}-1200.webp 1200w`}
        sizes="(max-width: 809px) 100vw, 650px"
        width="1200"
        height="900"
        alt={photos[key]}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </div>
  )
}
