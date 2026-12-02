import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPrisma } from "@/lib/db";
import { RegisterForm } from "./RegisterForm";
import styles from "./register.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Daftar",
  robots: { index: false, follow: false },
};

export default async function RegisterPage({ params }: PageProps<"/r/[slug]">) {
  const { slug } = await params;
  // Postgres rejects NUL, so such a slug can match no event.
  if (decodeURIComponent(slug).includes("\u0000")) notFound();
  const event = await getPrisma().event.findUnique({
    where: { slug },
    select: { name: true, registrationOpen: true, maxParticipants: true, _count: { select: { participants: true } } },
  });
  if (!event) notFound();

  const full = event.maxParticipants !== null && event._count.participants >= event.maxParticipants;
  // Read at request time (not build time) so the key can change without a rebuild.
  const siteKey = process.env.TURNSTILE_SITE_KEY ?? "";

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className="wordmark">
          Antri<span>Aja</span>
        </p>
      </header>
      <main className={styles.main}>
        <h1 className={styles.event}>{event.name}</h1>
        {!event.registrationOpen ? (
          <Closed title="Pendaftaran ditutup" body="Pendaftaran untuk acara ini sudah tidak dibuka." />
        ) : full ? (
          <Closed title="Kuota penuh" body="Semua tempat sudah terisi. Tanyakan ke penyelenggara acara." />
        ) : !siteKey ? (
          <Closed title="Pendaftaran belum bisa dipakai" body="Ada masalah di sisi kami. Hubungi penyelenggara acara." />
        ) : (
          <RegisterForm slug={slug} siteKey={siteKey} />
        )}
      </main>
    </div>
  );
}

function Closed({ title, body }: { title: string; body: string }) {
  return (
    <section className={styles.card} aria-labelledby="state-title">
      <h2 id="state-title" className={styles.stateTitle}>
        {title}
      </h2>
      <p>{body}</p>
    </section>
  );
}
