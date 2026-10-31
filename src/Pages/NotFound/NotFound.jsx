import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import Button from '../../components/Button/Button.jsx'
import usePageMeta from '../../lib/usePageMeta.js'
import styles from './NotFound.module.css'

export default function NotFound() {
  usePageMeta('Page not found | Dr. M. Bagavathi Vinuthi')

  return (
    <>
      <PageHeader
        label="Page not found"
        title="We could not find that page."
        text="The link may be out of date or the page may have moved."
      >
        <Button variant="white" to="/">
          Back to Home
        </Button>
      </PageHeader>
      <div className={styles.space} />
    </>
  )
}
