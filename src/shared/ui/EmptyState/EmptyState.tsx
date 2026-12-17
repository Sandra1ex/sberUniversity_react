import styles from "./EmptyState.module.css"

interface EmptyStateProps {
  title: string
  imgSrc: string
  altText: string
}

export const EmptyState = ({ title, imgSrc, altText }: EmptyStateProps) => {
  return (
    <div className={styles.emptyState}>
      <img className={styles.image} src={imgSrc} alt={altText} />
      <p className={styles.title}>{title}</p>
    </div>
  )
}
