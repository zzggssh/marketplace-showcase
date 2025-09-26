import styles from './Spinner.module.css';

type SpinnerProps = {
  label?: string;
};

export const Spinner = ({ label }: SpinnerProps) => {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true" />
      {label ? <p className={styles.label}>{label}</p> : null}
    </div>
  );
};

