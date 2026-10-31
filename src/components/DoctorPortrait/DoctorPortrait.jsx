import styles from './DoctorPortrait.module.css'

// Stock photo (Pexels) standing in for Dr. Vinuthi. Replace the files in
// public/images (dr-vinuthi-560.webp, dr-vinuthi-1000.webp, avatar.webp).
export default function DoctorPortrait({ crop = false, className = '', label = '', priority = false }) {
  if (crop) {
    return (
      <img
        className={`${styles.img} ${className}`}
        src="/images/avatar.webp"
        width="192"
        height="192"
        alt=""
        decoding="async"
      />
    )
  }

  return (
    <img
      className={`${styles.img} ${styles.portrait} ${className}`}
      src="/images/dr-vinuthi-1000.webp"
      srcSet="/images/dr-vinuthi-560.webp 560w, /images/dr-vinuthi-1000.webp 1000w"
      sizes="(max-width: 809px) 62vw, 470px"
      width="1000"
      height="1250"
      alt={label}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  )
}
