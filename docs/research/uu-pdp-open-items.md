# UU PDP: second pass on the open items

Researched 2026-12-02. **Not legal advice.** This is an engineer's reading of primary
texts, written to guide product decisions. A lawyer qualified in Indonesian law must
check it before anyone relies on it. It follows on from `docs/research/uu-pdp.md` and
covers the items marked [PERLU DICEK AHLI HUKUM] there.

## Method and sources

Only primary sources are cited: official texts of laws and regulations, ministry and
DPR pages, and Constitutional Court (MK) records. Law-firm blogs and secondary copies
of the PP were seen in search results but **not used**. I extracted each PDF with
`pdftotext` and read the articles cited below. An article number appears here only if
I read it in the text.

| Short name | Primary text (all read) |
|---|---|
| UU PDP | UU 27/2022: <https://peraturan.bpk.go.id/Download/224884/UU%20Nomor%2027%20Tahun%202022.pdf> |
| UU PA | UU 23/2002 Perlindungan Anak: <https://peraturan.bpk.go.id/Download/32745/UU%20Nomor%2023%20Tahun%202002.pdf>; amended by UU 35/2014: <https://peraturan.bpk.go.id/Download/28052/UU%20Nomor%2035%20Tahun%202014.pdf> |
| UUPK | UU 8/1999 Perlindungan Konsumen: <https://peraturan.bpk.go.id/Download/33784/UU%20Nomor%208%20Tahun%201999.pdf> |
| UU ITE 2024 | UU 1/2024 (second amendment of UU ITE): <https://peraturan.bpk.go.id/Download/332870/UU%20Nomor%201%20Tahun%202024.pdf> |
| PP 71/2019 | PSTE: <https://peraturan.bpk.go.id/Download/112816/PP%20Nomor%2071%20Tahun%202019.pdf> |
| PP 17/2025 | Child protection in electronic systems ("PP Tunas"): <https://peraturan.bpk.go.id/Download/377994/PP%20Nomor%2017%20Tahun%202025.pdf> |
| Permen 20/2016 | Permenkominfo 20/2016, personal data protection in electronic systems: <https://peraturan.bpk.go.id/Download/142743/Permen%20Kominfo%20Nomor%2020%20Tahun%202016.pdf> (BPK status "Berlaku": <https://peraturan.bpk.go.id/Details/150543/permenkominfo-no-20-tahun-2016>) |
| Kepmen 142/2026 | Kepmen Komdigi 142/2026 (indicators for products likely used by children): <https://jdih.komdigi.go.id/index.php/produk_hukum/unduh/id/1009/t/keputusan+menteri+komunikasi+dan+digital+nomor+142+tahun+2026> |

## 1. Implementing regulation (PP 33/2026)

**Verdict: still unverifiable.** I found no official text.

- **Where I looked on 2026-12-02:**
  - peraturan.go.id: the PP list links PP files up to 31/2026. `/id/pp-no-33-tahun-2026`
    and `/files/pp-no-33-tahun-2026.pdf` redirect (302), while `pp-no-31-tahun-2026` returns
    the page and a PDF. The same redirect happens for numbers 32 to 40.
  - JDIH BPK: searching PP, 2026 returns 27 items, the newest being PP 31/2026. Searching
    "pelindungan data pribadi" with number 33 and year 2026 returns 0 results.
  - JDIH Setneg (<https://jdih.setneg.go.id/>): the homepage "Terbaru" (latest) list shows
    UU 27/2026 (Pelindungan Ketenagakerjaan, 28 Oct 2026) as its newest item. The newest PP
    is 31/2026 (2 Jul 2026). PP 33/2026 is not listed. I did not run a full search there.
  - JDIH Setkab and JDIHN: unreachable. JDIH Kemenkum: reachable, but a site search found nothing.
  - Komdigi press releases: komdigi.go.id returns 403 to automated fetches. Web search
    restricted to Komdigi domains found no release on PP 33/2026.
- **Primary sources that name the PP but are not its text:**
  - DPR news, 4 Nov 2026, quoting a Komisi I member on "terbitnya Peraturan Pemerintah
    Nomor 33 Tahun 2026 tentang Peraturan Pelaksanaan UU PDP":
    <https://www.dpr.go.id/kegiatan-dpr/berita/Taufiq-R-Abdullah-Desak-Pemerintah-Segera-Bentuk-Badan-Pelindungan-Data-Pribadi-70409>
  - The earlier file also lists Kemenko Kumham Imipas and Pemkot Yogyakarta pages.
- **Number:** 33/2026 is consistent across the government pages above. **Enactment date**
  (blogs: 16 July 2026, LN 2026 No. 88) and **effective date** (16 January 2027, said to be
  in its Pasal 225): **not verified**. I did not read the PP's closing article.
- **Breach-clock start, deletion deadlines, DPO, DPIA thresholds, cross-border detail,
  lembaga status in the PP:** not read, so nothing is cited. Secondary summaries were
  ignored on purpose.

## 2. Supervisory authority (lembaga PDP)

**Verdict: partly resolved.** As of the latest primary statement I found (4 Nov 2026),
the authority **had not been established**. I found no Perpres and no notification channel.

- **UU PDP Pasal 58(2)–(5)**: the lembaga carries out PDP functions, is set up by the
  President, is responsible to the President, and is regulated "dengan Peraturan Presiden".
- **Komdigi press release No. 131/HM-KKD/7/2026, 22 Jul 2026**
  (<https://portal.komdigi.go.id/kanal-publik/berita-kini/10412>): the government is
  "memfinalisasi pembentukan Otoritas Pelindungan Data Pribadi", and the Perpres is
  "ditargetkan rampung sekitar dua bulan mendatang". The authority is projected to sit
  outside the ministry and report to the President through Komdigi.
- **DPR, 4 Nov 2026** (link in section 1): urges that the government "jangan menunda-nunda
  pembentukan Badan Pelindungan Data Pribadi". The authority is therefore not yet formed.
- **MK case 236/PUU-XXIV/2026** challenges Pasal 58(5) and 61 over the delay. A DPR
  statement in the case is reported on JDIH DPR, 27 Jul 2026:
  <https://jdih.dpr.go.id/berita/detail/id/67733/t/Pembentukan+Lembaga+Perlindungan+Data+Pribadi+Tak+Bertentangan+Dengan+UUD+45>.
  The hearing record of 11 Aug 2026 contains witness testimony that the lembaga is
  "belum terbentuk":
  <https://www.mkri.id/public/content/persidangan/risalah/14783_Risalah-pdf_PERMOHONAN%20NOMOR%20236.PUU-XXIV.2026%20tgl.%2011%20Agustus%202026.pdf>.
  I found no ruling.
- **JDIH BPK, Perpres 2026:** the list of 37 items, up to No. 46, has no PDP lembaga Perpres.
- **How to notify:** no official channel was found. **UU PDP Pasal 46(1)** still requires
  notice to the subject **and** the lembaga within 3 x 24 hours. Two older rules still
  require notice to the subject:
  - **PP 71/2019 Pasal 14(5)**: written notice to the data owner when protection fails.
  - **Permen 20/2016 Pasal 28 huruf c angka 4**: written notice to the owner no later than
    **14 days** "sejak diketahui" (from discovery).

  Neither names an authority to notify. Practical reading (mine): notify subjects
  within 3 x 24 hours, and keep a dated record of the notice that would have gone to the
  lembaga.

## 3. Consent vs contract for a queue registration

**Verdict: partly resolved.** The text is read. It allows either basis, but there is a
real tension a lawyer must settle.

- **UU PDP Pasal 20(2)**: (a) explicit valid consent for stated purposes; (b) "pemenuhan
  kewajiban perjanjian dalam hal Subjek Data Pribadi merupakan salah satu pihak atau untuk
  memenuhi permintaan Subjek Data Pribadi pada saat akan melakukan perjanjian"; (f)
  legitimate interests. **Penjelasan of Pasal 20(2) huruf a and b: "Cukup jelas"** (no
  further guidance). Only huruf d (vital interest) is explained.
- **Pasal 21(1)**: the information duty is written for consent-based processing.
- **Tension, Pasal 23**: "Klausul perjanjian yang di dalamnya terdapat permintaan
  pemrosesan Data Pribadi yang tidak memuat persetujuan yang sah secara eksplisit ...
  dinyatakan batal demi hukum." Read literally, a processing clause inside terms of
  service needs explicit consent even if Pasal 20(2)(b) exists. Penjelasan: "Cukup jelas".
- **PP 71/2019 Pasal 14(3)**: processing "harus memenuhi ketentuan adanya persetujuan yang
  sah". **Pasal 14(4)** begins "Selain adanya persetujuan ..." and lists contract and the
  other bases. It can be read as requiring consent *plus* a basis. Under **UU PDP Pasal 75**,
  older rules survive only "sepanjang tidak bertentangan" (where they do not conflict) with the UU.
- **Engineering take (not legal advice):** keep explicit consent as the working basis,
  as ADR 0005 already does. It satisfies 20(2)(a), PP 71 Pasal 14(3) and Pasal 23 at once.
  The cost is that withdrawal (Pasal 9, Pasal 40) must end processing.

## 4. Age of a child

**Verdict: resolved for the general definition (under 18).** How the PP 33 definition
reads is unknown.

- **UU PA Pasal 1 angka 1** (UU 23/2002; restated unchanged by UU 35/2014): "Anak adalah
  seseorang yang belum berusia 18 (delapan belas) tahun, termasuk anak yang masih dalam
  kandungan."
- **UU PDP Pasal 25(2)**: children's data needs consent from a parent and/or guardian
  "sesuai dengan ketentuan peraturan perundang-undangan". This points to other laws, such
  as UU PA, for who counts as a child.
- **Permen 20/2016 Pasal 37(1)–(3)**: if the owner is a child under the laws, consent is
  given by the parent (biological father or mother) or guardian.
- **PP 17/2025 Pasal 1 angka 1**: "Anak" = under 18. It applies to electronic-system
  operators whose products are designed for, or "mungkin digunakan atau diakses oleh",
  children (**Pasal 3(3), 4(1)**; indicators in **Pasal 4(2)**, detailed by Kepmen 142/2026).
  - **Pasal 9(1)**: parental or guardian consent is required before a child uses the
    product. **9(2)**: from age 17, the child may consent, with notice to the parent.
    **9(5)**: if the parent refuses, the child's consent is void and the data must be deleted.
  - **Pasal 21(1)**: age bands for *accounts* (under 13, 13–15, 16–17). AntriAja has no
    participant accounts.
  - **Pasal 49**: two years to comply from promulgation (27 Mar 2025, LN 2025 No. 36),
    which by my count ends 27 Mar 2027.
- Whether a general event queue is a product "likely accessed by children" under PP 17/2025
  is a judgement call for a lawyer. A queue for a school or children's event probably would be.

## 5. Liability caps and exclusions in terms of service

**Verdict: partly resolved.** The text is read. Whether it applies to AntriAja is a legal question.

- **UUPK Pasal 18(1)** forbids a *pelaku usaha* offering goods or services "yang ditujukan
  untuk diperdagangkan" from using standard clauses that, among others, (a) "menyatakan
  pengalihan tanggung jawab pelaku usaha" (shift the business's liability).
  - **18(2)**: no hard-to-see or unreadable clauses.
  - **18(3)**: such clauses are "batal demi hukum" (void).
  - **18(4)**: the business must amend conflicting clauses.
  - **Pasal 62(1)**: violating Pasal 18 is a crime (up to 5 years or Rp2 billion).
  - Penjelasan of 18(1): the aim is equal standing with consumers. Each letter is "Cukup jelas".
- **Definitions, UUPK Pasal 1**: angka 2 *konsumen* (user of goods or services, not for
  resale); angka 3 *pelaku usaha* (anyone running business activity "dalam berbagai bidang
  ekonomi"); angka 5 *jasa*; angka 10 *klausula baku* (terms set unilaterally in advance).
  - Whether a free queue tool, a panitia, or the operator is a *pelaku usaha* offering a
    service "untuk diperdagangkan" is **not answered by the text**.
- **UU PDP Pasal 22(5) and 23**: consent or contract clauses that fail the consent rules are
  void (read in the earlier file and again here). **Pasal 47** makes the controller
  accountable. Nothing in the UU allows contracting out of these duties.
- **Engineering take:** do not write "we accept no liability" for participant data. At
  most, describe the panitia/operator split of responsibility (Pasal 51(3), 51(6)).

## 6. Cross-border transfer (Cloudflare, Google)

**Verdict: partly resolved.** The definition and older rules are read. No official list of
"equal protection" countries was found.

- **Penjelasan of UU PDP Pasal 16(1)(e)** (re-read): "transfer" is "perpindahan,
  pengiriman, dan/atau penggandaan Data Pribadi ... dari Pengendali Data Pribadi kepada
  pihak lain".
  - Data passing through or copied to a foreign-hosted provider fits these words on a
    plain reading. No primary text names Cloudflare, Google or CDN transit.
- **UU PDP Pasal 56(2)–(4)**: (2) equal or higher protection; (3) otherwise adequate and
  binding safeguards; (4) otherwise consent. The PP sets the detail. **Penjelasan Pasal 56: "Cukup jelas".**
- **PP 71/2019 Pasal 21(1)–(3)**: a private-scope operator *may* store and process data
  outside Indonesia, provided it keeps supervision and law enforcement effective and gives access.
- **Permen 20/2016 Pasal 22(1)–(2)**: sending personal data abroad requires
  "berkoordinasi dengan Menteri" by reporting the plan (destination country, recipient,
  date, purpose) and the result. BPK lists the regulation as "Berlaku".
  - Whether it survives UU PDP Pasal 56 (via Pasal 75), and whether it applies to transit
    through Cloudflare, is a lawyer question.
- **No official adequacy or "setara" country list** turned up in JDIH Komdigi, JDIH BPK or
  Komdigi pages.

## 7. Staff-ticked consent at walk-up registration

**Verdict: still unverifiable.** No primary text addresses consent recorded by another
person on the subject's behalf.

- **UU PDP Pasal 22(1)–(3)**: consent is "tertulis atau terekam" (written or recorded),
  electronic or not, and both forms have equal force. "Terekam" is not defined (Penjelasan:
  "Cukup jelas"). It plausibly covers a recorded spoken yes, but the text does not say so.
- **Pasal 24**: the controller must be able to show proof of consent.
- **Permen 20/2016 Pasal 1 angka 4**: *Persetujuan* is a written statement, manual or
  electronic, "yang diberikan oleh Pemilik Data Pribadi setelah mendapat penjelasan secara
  lengkap". **Pasal 6**: a consent form in Bahasa Indonesia must be provided.
- The only consent-by-another-person rules I found are for children (UU PDP Pasal 25(2),
  Permen 20/2016 Pasal 37) and people with disabilities (UU PDP Pasal 26). None covers
  staff acting for an adult.
- **Engineering take:** treat the staff tick as a *record* of the person's own spoken
  consent. Staff should read or show the short notice first, and the log should record
  that the walk-up path was used. Whether that is enough proof under Pasal 24 is for a lawyer.

## 8. Retention period for event-registration data

**Verdict: partly resolved, with a new risk.** No law sets a period for event or queue
data, but an older rule sets a **minimum** that conflicts with ADR 0006.

- No UU, PP or Permen I read sets a retention period for event registration.
- **UU PDP Pasal 42(1)** and **43(1)** (earlier file): stop processing and delete when the
  purpose is achieved or the retention period ends.
- **PP 71/2019 Pasal 14(1)(g)**: data is destroyed or deleted "kecuali masih dalam masa
  retensi sesuai dengan kebutuhan berdasarkan ketentuan peraturan perundang-undangan".
  **Pasal 16(1)(d)–(e)**: erasure covers data no longer matching its purpose, or kept past
  the time set by agreement or law.
- **New risk, Permen 20/2016 Pasal 15(3)**: personal data stored in an electronic system
  "wajib disimpan" (a) per the sector rule, or **(b) "paling singkat 5 (lima) tahun" (at least
  five years) if no specific rule exists**.
  - **Pasal 16**: for a former user, the period counts from their last day as a user.
  - BPK lists this Permen as "Berlaku".
  - **PP 71/2019 Pasal 103(1)**: implementing rules of the old PP 82/2012 stay in force
    unless they conflict with it or are replaced.
  - **UU PDP Pasal 75**: earlier PDP rules survive only where they do not conflict with the UU.
- **Conflict:** ADR 0006 deletes data 14 days after the event. Permen 20/2016 Pasal 15(3)(b)
  reads as requiring five years. Whether the Permen still binds after UU PDP Pasal 42–43
  (and PP 33/2026, if that replaces it) is the **key retention question for a lawyer**. I did
  not change any ADR.

## What changed vs `uu-pdp.md`

- **New primary sources read:** UU PA, UUPK, UU ITE 2024, PP 71/2019, PP 17/2025,
  Permen 20/2016 and Kepmen 142/2026.
- **Child age:** now sourced. Under 18 per UU PA Pasal 1 angka 1 and PP 17/2025 Pasal 1;
  parental consent per Permen 20/2016 Pasal 37 and PP 17/2025 Pasal 9.
- **Consumer law:** UUPK Pasal 18 is now read. The earlier file had not read it.
- **New risk:** Permen 20/2016 Pasal 15(3)(b) sets a five-year minimum retention, and
  Pasal 22 a duty to coordinate cross-border transfers with the minister. Neither was in
  the earlier file.
- **Breach notice:** an older 14-day subject-notice rule (Permen 20/2016 Pasal 28) and
  PP 71/2019 Pasal 14(5) are noted. The UU's 3 x 24 hours is stricter and governs.
- **Lawful basis:** the Pasal 23 vs 20(2)(b) tension and PP 71/2019 Pasal 14(3)–(4) are
  now spelled out.
- **Lembaga:** status is now backed by a Komdigi release (22 Jul 2026), DPR (4 Nov 2026)
  and the pending MK case 236/PUU-XXIV/2026. It was still not formed at the last check.
- **PP 33/2026:** unchanged. There is still no official text. The new evidence is that
  peraturan.go.id, JDIH BPK and the JDIH Setneg latest list all stop at PP 31/2026.

## Still needs a lawyer

1. **PP 33/2026:** official text, enactment date, LN number, effective date (16 Jan 2027?),
   and its rules on the breach clock, deletion deadlines, DPO, DPIA and transfers.
2. **Retention:** does Permen 20/2016 Pasal 15(3)(b) (five-year minimum) still bind a
   small event tool after UU PDP Pasal 42–43 and 75? This decides whether ADR 0006's
   14-day deletion is lawful.
3. **Lawful basis:** consent vs contract, given UU PDP Pasal 23 and PP 71/2019 Pasal 14(3)–(4).
4. **Breach notice while there is no lembaga:** to whom and how. Is Permen 20/2016's
   14-day rule displaced by the UU's 3 x 24 hours?
5. **Cross-border:** is Cloudflare or Google traffic a "transfer"? Which Pasal 56 route
   applies? Does Permen 20/2016 Pasal 22 coordination still apply?
6. **Children:** is AntriAja a product "likely accessed by children" under PP 17/2025 and
   Kepmen 142/2026? How can parental consent be collected at a walk-up queue?
7. **Staff-ticked consent:** is a staff-recorded spoken "yes" valid "terekam" consent with
   enough proof under Pasal 24?
8. **UUPK:** are the panitia or the operator a *pelaku usaha*, and is a free queue a
   service "untuk diperdagangkan"? What may terms of service say about liability?
