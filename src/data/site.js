export const doctor = {
  name: 'Dr. M. Bagavathi Vinuthi',
  short: 'Dr. M. Bagavathi Vinuthi',
  credentials: 'MS, MCh (Urology)',
  role: 'Consultant Urologist & Urogynecologist',
  hospital: 'MG Hospital',
  location: 'Thanjavur, Tamil Nadu',
}

export const navLinks = [
  { label: 'About', to: '/about' },
  { label: 'Specialties', to: '/services' },
  { label: 'Conditions', to: '/conditions' },
  { label: 'Articles', to: '/articles' },
  { label: 'Contact', to: '/contact' },
]

export const hero = {
  trust: `${doctor.credentials} | ${doctor.hospital}, Thanjavur`,
  bottomTitle: 'Comprehensive Urological Care',
  stat: {
    label: 'Areas of specialised care',
    value: 5,
    text: 'From female urology and kidney stones to recurrent UTIs, urogynecology and general urology.',
  },
  valuesLabel: 'Our approach',
  values: ['Evidence-based', 'Personalised', 'Compassionate'],
  photoAlt: 'Doctor smiling in a white coat with a stethoscope against a clear blue sky',
  badge: `${doctor.name} | ${doctor.credentials}`,
  titleLines: ['Expert Urological Care.', "A Special Focus on Women's Health."],
  text: 'From kidney stones and urinary infections to bladder control problems and female pelvic health, Dr. M. Bagavathi Vinuthi provides personalised evaluation and treatment to help patients regain comfort, confidence and quality of life.',
  tagline: 'Comprehensive urological care combining clinical expertise, evidence-based treatment and a compassionate approach to sensitive urinary health concerns.',
  primary: 'Book an Appointment',
  secondary: 'Explore Specialties',
  credit: doctor.role,
  creditSub: `${doctor.hospital}, Thanjavur`,
}

export const about = {
  label: 'About me',
  statement:
    'Dr. M. Bagavathi Vinuthi’s approach emphasises attentive listening, accurate diagnosis, clear communication and evidence-based treatment.',
  stats: [
    { value: 'MS, MCh', text: 'Qualified in Urology' },
    { value: 5, text: 'Areas of specialised care' },
    { value: 2, text: 'Complementary strengths: comprehensive urology and women’s urological health' },
  ],
  associated: { label: 'Associated with', name: `${doctor.hospital}, Thanjavur` },
  kicker: `Meet ${doctor.name}`,
  title: 'Dedicated to Better Urological Health',
  paragraphs: [
    'Dr. M. Bagavathi Vinuthi, M.S., M.Ch. (Urology), is a Consultant Urologist and Urogynecologist practising at MG Hospital, Thanjavur.',
    'Her clinical practice focuses on the diagnosis and management of urological conditions affecting both men and women, with a special interest in female urology, urinary incontinence and bladder health.',
    'From common urinary infections and kidney stones to complex bladder and pelvic-floor disorders, she aims to provide individualised care that addresses both the condition and its impact on everyday life.',
  ],
  quote: 'Every patient deserves to be heard, understood and treated with dignity.',
  note: 'She understands that urinary symptoms can be uncomfortable, distressing and sometimes difficult to discuss.',
}

export const video = {
  label: 'Play video',
  alt: 'Doctor reviewing a chart with a patient in a clinic',
  caption: 'From common urinary infections and kidney stones to complex bladder and pelvic-floor disorders, care is individualised, evidence-based and delivered with dignity.',
}

export const specialties = {
  label: 'Specialised care',
  title: 'Comprehensive urological care for men and women, with a dedicated focus on female urology.',
  cta: 'View all Services',
  cardCta: 'View Details',
  offerHeading: 'What I treat',
  items: [
    {
      id: 'female-urology',
      art: 'spec-female',
      title: 'Female Urology & Urinary Incontinence',
      text: 'Comprehensive evaluation and management of urinary leakage, overactive bladder, urgency, frequency and voiding dysfunction.',
      tags: ['Stress incontinence', 'Overactive bladder', 'Bladder dysfunction', 'Pelvic-floor disorders'],
    },
    {
      id: 'kidney-stones',
      art: 'spec-stone',
      title: 'Kidney Stones & Endourology',
      text: 'Diagnosis, prevention and treatment of kidney and ureteric stones, including minimally invasive interventions when indicated.',
      tags: ['Kidney stones', 'Ureteric stones', 'Ureteroscopy', 'Laser lithotripsy', 'RIRS'],
    },
    {
      id: 'recurrent-utis',
      art: 'spec-uti',
      title: 'Recurrent UTIs & Bladder Infections',
      text: 'Evidence-based evaluation and management of urinary tract infections, including recurrent infections and underlying predisposing conditions.',
      tags: ['Recurrent UTIs', 'Urine culture', 'Infection prevention', 'Postmenopausal urinary health'],
    },
    {
      id: 'urogynecology',
      art: 'spec-uro',
      title: 'Urogynecology & Pelvic Organ Prolapse',
      text: 'Evaluation of pelvic organ prolapse, pelvic-floor dysfunction and urinary symptoms associated with childbirth, ageing and menopause.',
      tags: ['Pelvic organ prolapse', 'Cystocele', 'Pelvic-floor dysfunction', 'Treatment planning'],
    },
    {
      id: 'general-urology',
      art: 'spec-general',
      title: 'General Urology & Men’s Urinary Health',
      text: 'Assessment and treatment of common urological concerns, including prostate enlargement, urinary obstruction, blood in urine and difficulty emptying the bladder.',
      tags: ['Prostate problems', 'Hematuria', 'Urinary retention', 'Voiding symptoms'],
    },
  ],
}

export const conditions = {
  label: 'Conditions we treat',
  title: 'Understanding Your Symptoms Is the First Step Towards Better Health',
  cta: 'View Details',
  items: [
    {
      slug: 'frequent-urination-and-urgency',
      art: 'cond-frequency',
      title: 'Frequent Urination & Urgency',
      text: 'Do you find yourself visiting the bathroom more often than usual or experiencing sudden, difficult-to-control urges? These symptoms may be associated with overactive bladder or other urinary conditions.',
    },
    {
      slug: 'urinary-leakage-in-women',
      art: 'cond-leakage',
      title: 'Urinary Leakage in Women',
      text: 'Urine leakage during coughing, sneezing, exercise or before reaching the toilet is common but not something you have to accept as inevitable. Effective treatment options are available.',
    },
    {
      slug: 'recurrent-urinary-tract-infections',
      art: 'cond-infection',
      title: 'Recurrent Urinary Tract Infections',
      text: 'Repeated urinary infections deserve appropriate evaluation. Identifying contributing factors can help guide treatment and prevention.',
    },
    {
      slug: 'kidney-stones-and-flank-pain',
      art: 'cond-stone',
      title: 'Kidney Stones & Flank Pain',
      text: 'Kidney stones can cause severe pain, blood in urine and urinary obstruction. Timely diagnosis helps determine whether observation, medication or intervention is required.',
    },
  ],
}

export const why = {
  label: 'Why choose Dr. M. Bagavathi Vinuthi',
  title: 'Personalised Care, Built on Trust',
  items: [
    {
      icon: 'heart',
      title: 'A Dedicated Focus on Women’s Urological Health',
      text: 'Providing a comfortable and respectful environment for discussing sensitive urinary and pelvic-floor concerns.',
    },
    {
      icon: 'book',
      title: 'Evidence-Based Treatment',
      text: 'Clinical decisions guided by established medical evidence, careful assessment and individual patient needs.',
    },
    {
      icon: 'chat',
      title: 'Clear Communication',
      text: 'Helping patients understand their diagnosis, treatment options and expected outcomes before making decisions.',
    },
    {
      icon: 'stethoscope',
      title: 'Comprehensive Urological Care',
      text: 'Addressing a broad range of urinary conditions, from recurrent infections and kidney stones to bladder dysfunction and urinary incontinence.',
    },
  ],
}

export const journey = {
  label: 'Your care journey',
  title: 'From the first consultation to follow-up, every step is explained.',
  prev: 'Previous step',
  next: 'Next step',
  cta: 'Book Your Consultation',
  steps: [
    {
      art: 'consult',
      statement: 'Your story comes first.',
      author: 'Consultation',
      authorSub: 'Your first visit',
      chip: 'First visit',
      title: 'A private, unhurried conversation',
      blocks: [
        {
          heading: 'What we discuss',
          text: 'Your symptoms, how long you have had them, your medical history and how they affect daily life.',
        },
        {
          heading: 'What to bring',
          text: 'Previous reports, scans, urine tests and a list of current medicines, if you have them.',
        },
      ],
    },
    {
      art: 'evaluate',
      statement: 'Clear answers start with an accurate diagnosis.',
      author: 'Evaluation',
      authorSub: 'Finding the cause',
      chip: 'Evaluation',
      title: 'Understanding the cause',
      blocks: [
        {
          heading: 'Assessment',
          text: 'A focused clinical examination, with urine tests, imaging or other investigations only when they are needed.',
        },
        {
          heading: 'Your questions',
          text: 'Findings are explained in plain language so you understand what is happening and why.',
        },
      ],
    },
    {
      art: 'plan',
      statement: 'Options are explained before decisions are made.',
      author: 'Treatment planning',
      authorSub: 'Choosing the way forward',
      chip: 'Treatment plan',
      title: 'A plan that fits you',
      blocks: [
        {
          heading: 'Your choices',
          text: 'Medicines, lifestyle measures, pelvic-floor care or procedures are discussed with their expected outcomes, where relevant.',
        },
        {
          heading: 'Shared decisions',
          text: 'Your preferences, health and daily routine guide the plan we agree on together.',
        },
      ],
    },
    {
      art: 'followup',
      statement: 'Care continues after the consultation.',
      author: 'Follow-up',
      authorSub: 'Review and support',
      chip: 'Follow-up',
      title: 'Reviewing your progress',
      blocks: [
        {
          heading: 'Checking progress',
          text: 'Follow-up visits look at how you are responding and whether the plan needs adjusting.',
        },
        {
          heading: 'Prevention',
          text: 'Guidance to help reduce the chance of symptoms returning, such as recurrent infections or stones.',
        },
      ],
    },
  ],
}

export const appointment = {
  label: 'Book appointment',
  title: 'Take the First Step Towards Better Urinary Health',
  intro:
    'Whether you’re experiencing recurring urinary infections, kidney stones, bladder control difficulties or other urinary concerns, professional evaluation can help you understand your symptoms and available treatment options.',
  formTitle: `Consult ${doctor.name}`,
  formSub: 'Book Your Consultation',
  formNote:
    'Appointment enquiries can be submitted through the form below. Our team will contact you to confirm availability.',
  urgent:
    'For urgent symptoms such as inability to pass urine, fever with severe flank pain or significant bleeding, seek immediate medical attention rather than waiting for an online appointment.',
  times: ['Morning', 'Afternoon', 'Evening'],
  submit: 'Book Appointment',
  successTitle: 'Thank you, your enquiry has been received.',
  successText: 'Our team will contact you to confirm availability.',
}

export const insights = {
  label: 'Urology insights',
  title: 'Understanding Your Urinary Health',
  text: 'Clear, scientifically grounded information to help you recognise symptoms, understand common urological conditions and make informed healthcare decisions.',
  items: [
    {
      slug: 'why-are-utis-more-common-in-women',
      art: 'infection',
      tag: 'Women’s health',
      title: 'Why Are UTIs More Common in Women?',
      text: 'Understanding the anatomical and hormonal factors behind urinary infections.',
    },
    {
      slug: 'do-tomatoes-and-tomato-seeds-cause-kidney-stones',
      art: 'stone',
      tag: 'Kidney stones',
      title: 'Do Tomatoes and Tomato Seeds Cause Kidney Stones?',
      text: 'Separating popular dietary myths from scientific evidence.',
    },
    {
      slug: 'urine-leakage-after-childbirth-is-it-normal',
      art: 'pelvic',
      tag: 'Pelvic health',
      title: 'Urine Leakage After Childbirth: Is It Normal?',
      text: 'Why incontinence occurs and when to seek treatment.',
    },
    {
      slug: 'why-do-you-wake-up-frequently-to-urinate',
      art: 'frequency',
      tag: 'Bladder health',
      title: 'Why Do You Wake Up Frequently to Urinate?',
      text: 'Exploring nocturia and the conditions that can contribute to it.',
    },
  ],
}

export const faq = {
  label: 'FAQs',
  title: 'Common Questions, Clear Answers',
  groups: [
    {
      name: 'General',
      items: [
        {
          q: 'When should I consult a urologist?',
          a: 'Consult a urologist for persistent burning urination, recurrent UTIs, urinary leakage, difficulty passing urine, kidney stone symptoms or blood in the urine. Fever with flank pain or inability to pass urine requires urgent assessment.',
        },
        {
          q: 'Can women consult a urologist?',
          a: 'Yes. Urologists care for the urinary tract in both men and women. Women commonly consult a urologist for recurrent urinary infections, urine leakage, urgency, difficulty emptying the bladder, kidney stones and pelvic-floor concerns. Dr. M. Bagavathi Vinuthi has a special interest in female urology.',
        },
      ],
    },
    {
      name: 'Conditions',
      items: [
        {
          q: 'Is urine leakage after childbirth normal?',
          a: 'It is common, but it is not something you simply have to live with. Pregnancy and childbirth can weaken the pelvic floor, which may lead to leakage when coughing, sneezing or exercising. If leakage continues or affects daily life, an evaluation can identify the cause and suitable treatment options.',
        },
        {
          q: 'Does frequent urination always mean a UTI?',
          a: 'No. Frequent urination can also be linked to an overactive bladder, high fluid or caffeine intake, diabetes, prostate enlargement in men and other causes. A urinary infection usually comes with burning, urgency or cloudy urine, and an evaluation helps tell the causes apart.',
        },
      ],
    },
    {
      name: 'Treatment',
      items: [
        {
          q: 'Do all kidney stones require surgery?',
          a: 'No. Many small stones pass on their own with fluids and medication, while larger stones, stones causing blockage or infection, or stones causing persistent pain may need an intervention. Imaging and a clinical assessment help decide the right approach.',
        },
        {
          q: 'Can recurrent UTIs be prevented?',
          a: 'Often they can be reduced. Looking for contributing factors such as incomplete bladder emptying, stones, hormonal changes after menopause and fluid habits helps guide prevention, and a urine culture helps choose the right treatment instead of repeated guesswork.',
        },
      ],
    },
    {
      name: 'Appointments',
      items: [
        {
          q: 'How do I request an appointment?',
          a: 'Submit the appointment enquiry form on this page. Our team will contact you to confirm availability.',
        },
        {
          q: 'What if my symptoms are urgent?',
          a: 'Inability to pass urine, fever with severe flank pain or significant bleeding needs immediate medical attention. Please go to the nearest emergency department rather than waiting for an online appointment.',
        },
      ],
    },
  ],
}

export const footer = {
  text: 'Advancing urinary health through knowledge, compassionate care and evidence-based treatment.',
  ctaTitle: 'Take the first step towards better urinary health',
  cta: 'Book Your Consultation',
  navTitle: 'Navigation',
  nav: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Specialties', to: '/services' },
    { label: 'Conditions', to: '/conditions' },
    { label: 'Health Education', to: '/articles' },
    { label: 'FAQs', to: '/contact#faq' },
    { label: 'Contact', to: '/contact' },
  ],
  cards: [
    { title: 'Consultant', lines: [doctor.name, `${doctor.credentials}`, doctor.role] },
    { title: 'Location', lines: [doctor.hospital, 'Thanjavur, Tamil Nadu'] },
    {
      title: 'Appointments',
      lines: ['Use the enquiry form on the Contact page', 'Our team will confirm availability'],
    },
  ],
  copyright: `© 2026 ${doctor.name}. All rights reserved.`,
  top: 'Back to top',
}
