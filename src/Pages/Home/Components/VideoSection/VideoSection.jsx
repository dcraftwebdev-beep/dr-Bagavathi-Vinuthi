import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import { video } from '../../../../data/site.js'
import styles from './VideoSection.module.css'

export default function VideoSection() {
  const [playing, setPlaying] = useState(false)
  const ref = useRef(null)

  const start = () => {
    setPlaying(true)
    requestAnimationFrame(() => ref.current?.play().catch(() => {}))
  }

  return (
    <section className={styles.section} aria-label="Video">
      <Reveal className={styles.card}>
        {playing ? (
          <video
            ref={ref}
            className={styles.media}
            src="/video/consultation.mp4"
            poster="/images/video-poster-1280.webp"
            controls
            playsInline
            preload="metadata"
            aria-label={video.alt}
          />
        ) : (
          <>
            <img
              className={styles.media}
              src="/images/video-poster-1280.webp"
              srcSet="/images/video-poster-640.webp 640w, /images/video-poster-1280.webp 1280w"
              sizes="(max-width: 809px) 100vw, 1313px"
              width="1280"
              height="676"
              alt={video.alt}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.shade} aria-hidden="true" />
            <button type="button" className={styles.play} onClick={start} aria-label={video.label}>
              <Play size={28} fill="currentColor" aria-hidden="true" />
            </button>
            <p className={styles.caption}>{video.caption}</p>
          </>
        )}
      </Reveal>
    </section>
  )
}
