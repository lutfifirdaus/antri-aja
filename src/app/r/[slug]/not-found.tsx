import styles from "./register.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className="wordmark">
          Antri<span>Aja</span>
        </p>
      </header>
      <main className={styles.main}>
        <section className={styles.card} aria-labelledby="nf-title">
          <h1 id="nf-title" className={styles.stateTitle}>
            Acara tidak ditemukan
          </h1>
          <p>Periksa lagi alamat yang Anda buka, atau minta tautan yang benar ke penyelenggara.</p>
        </section>
      </main>
    </div>
  );
}
