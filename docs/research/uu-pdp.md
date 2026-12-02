# UU PDP (Law 27/2022) and its implementing PP: what applies to AntriAja

Researched 2026-12-02. **Not legal advice.** This is an engineer's reading of the
primary text, written to guide product decisions. A lawyer qualified in Indonesian
law should check it before anyone relies on it for compliance.

## Sources and method

- **UU 27/2022 official text** (Setneg "Salinan", 50-page PDF with elucidation):
  <https://peraturan.bpk.go.id/Download/224884/UU%20Nomor%2027%20Tahun%202022.pdf>
  (detail page: <https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022>).
  I extracted the text with `pdftotext` and read the body (Pasal 1 to 76) and the
  relevant elucidation. Where the OCR dropped words (Pasal 4(3), 25, 76), I rendered
  the page as an image and read it directly.
- Article numbers below are cited only where I read them in that PDF. "Pasal" =
  article, "ayat" = paragraph, "huruf" = letter, "Penjelasan" = official elucidation.
- **The implementing PP:** I could not get its official text (see section 1b).

## 1. Effective dates

### 1a. UU 27/2022 (verified)

- Enacted (*disahkan*) and promulgated (*diundangkan*) in Jakarta on **17 October 2022**;
  LN 2022 No. 196, TLN 6820 (signature block; BPK metadata).
- **Pasal 76**: "Undang-Undang ini mulai berlaku pada tanggal diundangkan", so it has
  been **in force since 17 October 2022**.
- **Pasal 74** (transition period): controllers, processors and other parties must
  comply "paling lama 2 (dua) tahun sejak Undang-Undang ini diundangkan". By my
  calculation that ended **17 October 2024**. The full UU duties therefore already
  apply today, whatever the status of the PP.
- **Pasal 75**: existing data-protection rules stay in force where they do not conflict.
- Constitutional Court decision **151/PUU-XXII/2024** (listed on the BPK detail page)
  holds that the word "dan" in Pasal 53(1) huruf b is conditionally unconstitutional
  unless read as "dan/atau". This affects the DPO trigger (section 9).

### 1b. Implementing regulation ("GR 33/2026")

- **The identifier looks right, but I could not read the official text.** Three
  government websites (not the regulation itself) name it as "Peraturan Pemerintah
  Nomor 33 Tahun 2026 tentang Peraturan Pelaksanaan Undang-Undang Nomor 27 Tahun 2022
  tentang Pelindungan Data Pribadi":
  - DPR news, 4 Nov 2026: <https://www.dpr.go.id/kegiatan-dpr/berita/Taufiq-R-Abdullah-Desak-Pemerintah-Segera-Bentuk-Badan-Pelindungan-Data-Pribadi-70409>
  - Kemenko Kumham Imipas, 9 Nov 2026: <https://kumham-imipas.go.id/ruang-berita/berita-list/wujudkan-keselarasan-hukum-kemenko-kumham-imipas-petakan-tindak-lanjut-putusan-mk>
    (says MK 151/PUU-XXII/2024 is accommodated in "Pasal 142 ayat (1) huruf b" of the PP)
  - Pemkot Yogyakarta BKPSDM, 10 Nov 2026: <https://bkpsdm.jogjakota.go.id/detail/index/53251/mengenal-ropa-mencatat-bagaimana-data-pribadi-asn-dikelola-2026-11-11>
    (says it "mulai berlaku pada 16 Januari 2027")
- **Effective date 16 January 2027:** this matches the user's belief, but my only
  source is the Yogyakarta page plus law-firm blogs. I did not read the PP's closing
  article. **[PERLU DICEK AHLI HUKUM]**
- **Date of enactment** (blogs say 16 July 2026, LN 2026 No. 88; one Hukumonline entry
  says 15 July 2026): **not verified from a primary source. [PERLU DICEK AHLI HUKUM]**
- Where I looked for the official text without success:
  - peraturan.go.id: the PP listing (<https://peraturan.go.id/pp>) goes up to PP 31/2026;
    `/id/pp-no-33-tahun-2026` returns 404; `/files/pp-no-33-tahun-2026.pdf` returns an HTML page.
  - JDIH BPK: searching PP (jenis=10), 2026, number 33 returns nothing, while number 31
    and number 26 are found.
  - JDIH Komdigi: recent entries (IDs up to 1035) contain no PP 33/2026.
  - JDIH Setneg: its search API returned "Akses Dibatasi" (access restricted).
  - jdih.setkab.go.id: unreachable.
- **Consequence:** this file cites no PP article numbers, deadlines or fines. The PP
  may add detail (for example a deletion deadline or transfer mechanisms) that is
  missing here.
- The supervisory authority ("lembaga", **Pasal 58**) is set up by the President and
  regulated by Perpres. The DPR article (4 Nov 2026) says it had not yet been
  established. I have not confirmed its current status. **[PERLU DICEK AHLI HUKUM]**

## 2. Scope and data categories relevant to AntriAja

- **Pasal 2(1)**: applies to processing inside Indonesia, and outside Indonesia where
  there are legal effects in Indonesia or for Indonesian citizens abroad.
  **Pasal 2(2)**: does not apply to purely personal or household activity. A panitia
  running a public event is unlikely to fall under that exception.
- **Pasal 4(3)**: "general" personal data includes (a) full name. Penjelasan of
  Pasal 4(3) huruf f gives "nomor telepon seluler dan IP Address" as examples of data
  combined to identify a person. **Name, phone number and IP (Turnstile, tunnel logs)
  are therefore personal data.** Admin Google identities are personal data too.
  Staff PIN hashes are probably personal data when linked to a named staff member
  (my inference).
- **Pasal 4(2)**: "specific" data includes (e) "data anak" (children's data). See section 9.
- **Pasal 34(1)–(2)**: a data protection impact assessment (DPIA) is mandatory for
  high-risk processing, including (b) specific data, (c) large-scale processing and
  (f) use of new technology. Neither "skala besar" nor "teknologi baru" is defined
  in the UU.

## 3. Consent and proof of consent

- **Pasal 20(1)–(2)**: the controller needs a lawful basis. Options include (a)
  "persetujuan yang sah secara eksplisit" for one or more stated purposes, (b)
  performing a contract with the data subject, or at their request before entering one,
  and (f) other legitimate interests, with a balancing test.
- **Pasal 21(1)**: when relying on consent, the controller must tell the subject:
  (a) the legal basis; (b) the purpose; (c) the type and relevance of the data;
  (d) the retention period of documents containing the data; (e) the details of
  information collected; (f) the processing period; (g) the subject's rights.
  **Pasal 21(2)**: changes must be notified *before* they take effect.
- **Pasal 22(1)**: consent must be "tertulis atau terekam" (written or recorded).
  **22(2)**: electronic consent is allowed. **22(3)**: both forms have equal legal force.
- **Pasal 22(4)**: if the consent request also covers other matters, it must be clearly
  distinguishable, understandable and easy to access, in simple and clear language.
  The Penjelasan of 22(4)(c) says "bahasa" means **Bahasa Indonesia**.
  **22(5)**: consent that does not meet 22(1) and 22(4) is **void (batal demi hukum)**.
- **Pasal 23**: a contract clause that requests processing without explicit valid
  consent is void.
- **Pasal 24**: the controller "wajib menunjukkan bukti persetujuan" (must be able to
  show proof of consent). A stored consent timestamp, plus a record of what text or
  version was shown, is how this app would meet that.
- **Withdrawal:** **Pasal 9** gives the right to withdraw consent. **Pasal 40(1)–(2)**:
  the controller must stop processing no later than **3 x 24 hours** after receiving
  the withdrawal request. **Pasal 43(1)(b)**: data must be deleted after consent is
  withdrawn.

## 4. Retention, deletion and end of purpose

- **Pasal 16(2)(g)**: personal data is destroyed and/or deleted after the retention
  period ends or at the subject's request, unless another law provides otherwise.
- **Pasal 42(1)**: the controller must stop processing when (a) the retention period
  is reached, (b) the purpose has been achieved, or (c) the subject requests it.
- **Pasal 43(1)**: the controller must delete data that is (a) no longer needed for
  the purpose, (b) covered by a withdrawn consent, (c) the subject of a request, or
  (d) unlawfully obtained or processed.
- **Pasal 44(1)**: the duty to destroy (*memusnahkan*: make the data unusable for
  identifying the subject, per Penjelasan) applies on expiry under an archive
  retention schedule, on request, and in other listed cases.
- **Pasal 45**: the subject must be **notified** of deletion or destruction.
- **Pasal 31**: the controller must record all processing activities. **Pasal 52**
  applies this to the processor too.
- **No deletion deadline is stated in the UU.** **[PERLU DICEK AHLI HUKUM]** (it may
  be in the PP).

## 5. Data subject request deadlines (UU only)

| Request | Right | Controller duty and deadline |
|---|---|---|
| Correction or update | Pasal 6 | Pasal 30(1): **3 x 24 hours** after receiving the request; 30(2): tell the subject the result |
| Access, including the processing record | Pasal 7 | Pasal 32(1)–(2): **3 x 24 hours** after receiving the request |
| Copy | Pasal 7 | Penjelasan Pasal 7: free of charge except in certain conditions that need costs. **No separate deadline found** |
| Withdrawal of consent | Pasal 9 | Pasal 40(2): stop processing within **3 x 24 hours** |
| Restriction or suspension | Pasal 11 | Pasal 41(1): **3 x 24 hours**; 41(3): notify the subject |
| End processing, delete or destroy | Pasal 8 | Pasal 42–45 (section 4). **No deadline found in the UU** |
| Portability | Pasal 13 | Details deferred to the PP (Pasal 13(3)) |

- **Pasal 14**: requests under Pasal 6–11 are made by recorded request ("permohonan
  tercatat"), electronic or not.
- **Pasal 33**: grounds for refusing access to change data (danger to health or
  safety, disclosure of others' data, national security).

## 6. Breach notification

- **Pasal 46(1)**: if personal data protection fails, the controller must give
  **written notice no later than 3 x 24 hours** to **(a) the data subject and
  (b) the lembaga** (the authority).
- **Pasal 46(2)**: the notice must at least state what data was exposed, when and how
  it was exposed, and the handling and recovery steps.
- **Pasal 46(3)**: in certain cases the public must also be told. The Penjelasan gives
  examples: breaches that disrupt public services or seriously affect the public interest.
- The Penjelasan of 46(1) defines "kegagalan Pelindungan Data Pribadi" broadly: any
  failure of confidentiality, integrity or availability, intentional or not.
- **The UU does not say when the 3 x 24 hours starts** (occurrence, discovery or
  confirmation). **[PERLU DICEK AHLI HUKUM]**. How to notify a lembaga that may not
  yet exist is also open (section 1b).

## 7. Controller (Pengendali) vs processor (Prosesor)

- Definitions in **Pasal 1**. Controller (angka 4): decides the purpose and controls
  the processing. Processor (angka 5): processes on behalf of the controller.
- **Pasal 51(1)**: the processor must act on the controller's instructions.
  **51(3)**: that processing is within the **controller's responsibility**.
  **51(4)–(5)**: the processor may use another processor only with the controller's
  **prior written approval**. **51(6)**: processing outside the controller's
  instructions or purposes becomes the **processor's responsibility**.
- **Pasal 52**: Pasal 29 (accuracy), 31 (records), 35 (security measures),
  36 (confidentiality), 37 (supervision), 38 (protection from unlawful processing)
  and 39 (prevent unauthorized access) also apply to the processor.
- **Pasal 37**: the controller must supervise every party processing under its control.
  **Pasal 47**: the controller is accountable for its processing.
  **Pasal 49**: both must follow orders from the lembaga.
- **Pasal 18(2)**: joint controllers need an agreement on roles, aligned purposes and
  a shared contact person.
- **Sanctions.** **Pasal 57(1)–(3)**: administrative sanctions are written warnings,
  temporary suspension, deletion, and fines of up to **2% of annual revenue or
  receipts** "terhadap variabel pelanggaran". **Pasal 12**: the subject may sue for
  damages. **Pasal 65 and 67**: unlawful collection, disclosure or use of others'
  data is a crime (up to 4–5 years and Rp4–5 billion).
- **Implication for AntriAja (my inference, not legal advice):** the panitia is the
  controller. The instance operator acts as processor and needs written
  instructions, plus written approval for sub-processors such as Cloudflare (tunnel,
  Turnstile) under Pasal 51(5). Whether Google, for admin sign-in, is a sub-processor
  or an independent controller is **[PERLU DICEK AHLI HUKUM]**.

## 8. Cross-border transfer

- **Pasal 56(1)**: a controller may transfer data to a controller or processor outside
  Indonesia under these rules. The checks apply in order:
  - **56(2)**: the destination country must have protection "setara atau lebih tinggi"
    (equal or higher).
  - **56(3)**: if not, there must be "Pelindungan Data Pribadi yang memadai dan
    bersifat mengikat" (adequate and binding protection).
  - **56(4)**: if neither, the controller must get the **data subject's consent**.
- **Pasal 56(5)**: the details are left to the PP (not read). **Pasal 60(f)**: the
  lembaga assesses compliance with transfer requirements.
- Penjelasan of Pasal 16(1)(e): "transfer" includes moving, sending and/or
  **duplicating** data to another party. Routing through Cloudflare's edge or Google
  sign-in may therefore count as a transfer.
- Which countries count as "setara", and what counts as "memadai dan bersifat
  mengikat", is **not in the UU. [PERLU DICEK AHLI HUKUM]**

## 9. Terms of service, children, DPO

- **Limiting liability in terms of service:** I found **no UU article that expressly
  allows or forbids** limiting or excluding liability for PDP duties. Related rules:
  - Pasal 23 and 22(5) make clauses or consent that fail the consent rules void.
  - Pasal 47 and 51(3) put responsibility on the controller.
  - Pasal 51(6) shifts liability to a processor that exceeds its instructions.
  - Pasal 12 gives the subject a right to sue.
  - Statutory duties and administrative or criminal sanctions are imposed by law. A
    private contract is unlikely to waive them (my inference).
  - Whether a liability cap *between* the panitia and the operator is valid, and how
    consumer-protection rules on standard clauses apply, is **[PERLU DICEK AHLI HUKUM]**.
    I did not read the consumer-protection law.
- **Children:** under **Pasal 4(2)(e)**, children's data is "specific". **Pasal 25(1)–(2)**:
  it is processed "secara khusus" (specially) and **needs consent from a parent and/or
  guardian**. Under Pasal 34(2)(b), processing specific data triggers a DPIA. The UU
  does not define "anak" (age), and the Penjelasan of Pasal 25 says only "Cukup jelas".
  If minors can join a queue, this matters. **[PERLU DICEK AHLI HUKUM]**
- **Disabilities:** **Pasal 26**: special processing, and consent from the person
  and/or their guardian.
- **DPO** ("pejabat atau petugas", **Pasal 53(1)**): required where (a) processing is
  for public services; (b) core activities need regular, systematic, large-scale
  monitoring (MK 151/PUU-XXII/2024 reads "dan" here as "dan/atau"); or (c) core
  activities are large-scale processing of specific or criminal data. A small event
  queue tool is probably outside (b) and (c). An event run by a government body could
  fall under (a). "Skala besar" is undefined in the UU. **Pasal 54**: DPO duties.

## Unverified / needs a lawyer

1. The official text of **PP 33/2026**, which I could not open on peraturan.go.id,
   JDIH BPK, JDIH Komdigi, JDIH Setneg (blocked) or JDIH Setkab (unreachable). The
   number comes from DPR, Kemenko Kumham Imipas and Pemkot Yogyakarta pages.
2. The PP's **enactment date** (blogs: 16 July 2026; one says 15 July) and LN number (blogs: 88).
3. The PP's **effective date of 16 January 2027**: seen on one government page and in
   blogs, but not in the PP's own closing article.
4. Any **PP article numbers, deadlines or fines**. Blog claims, such as an article 185
   on fines and a 225-article structure, are excluded.
5. **Deletion or destruction deadline** after a request or at the end of purpose (none in the UU).
6. The **start point of the 3 x 24-hour breach clock** and how to notify a lembaga
   that may not yet exist.
7. Whether the **lembaga** has been formed (Perpres status).
8. **Cross-border transfer** mechanics: which countries are "setara", what counts as
   "memadai dan bersifat mengikat", and whether Cloudflare and Google flows are transfers.
9. Whether **Google** (admin sign-in) and **Cloudflare** are sub-processors or
   independent controllers, and the form of the processor agreement and sub-processor
   approval.
10. The **lawful basis** for the queue: explicit consent (Pasal 20(2)(a)) or contract
    (20(2)(b)). This decides whether withdrawal of consent ends the queue entry.
11. The **age threshold for "anak"**, and how to get parental consent at a walk-up queue.
12. Whether a **liability cap or exclusion** in terms of service, or in a
    panitia–operator agreement, is enforceable, including consumer-protection rules
    on standard clauses (not read).
13. Whether a small event tool triggers a **DPIA** (Pasal 34, e.g. "teknologi baru")
    or a **DPO** (Pasal 53, "skala besar").
