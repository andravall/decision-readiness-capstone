import { Locale } from '../domain/types';

export interface QuestLinkItem {
  label: string;
  href: string;
  kind: 'submission' | 'internal' | 'artifact' | 'brief';
}

export interface QuestTrailItem {
  phase: 'Q1' | 'Q2' | 'Q3' | 'Q5';
  code: string;
  challengeName: string;
  title: string;
  deliverable: string;
  status: string;
  tone: 'good' | 'warn' | 'accent' | 'neutral';
  completed: boolean;
  summary: string;
  boundary: string;
  links?: QuestLinkItem[];
}
export const QUEST_CATALOG: Record<Locale, QuestTrailItem[]> = {
  id: [
    {
      phase: "Q1",
      code: "Q1.02",
      challengeName: "Scan the Signals",
      title: "Reality Signal Map",
      deliverable: "10 Sinyal Masalah & 3 Prioritas Awal",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Saya dan Muhammad Faiz Roihan mencatat 10 sinyal masalah sehari-hari (Faiz S01–S05; saya S06–S10). Sinyal S07 tentang koordinasi jadwal kelompok yang berulang di WhatsApp dipilih untuk ditelusuri lebih lanjut.",
      boundary: "Skor dan perkiraan waktu di tahap ini hanya penyaringan awal, bukan bukti bahwa pengguna membutuhkan aplikasi baru.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q1-02-Mohammad-Ferdinand-Valliandra-3da333dd1d28801b99dcd81131812385",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/C-Zone-Q1-02-Turn-Signals-into-Evidence-3ca333dd1d2880b59d71cc6a33f6e9d1",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.03",
      challengeName: "Enter Their World",
      title: "User Context Observation Pack",
      deliverable: "Observasi Kontekstual, Activity Flow & Context Map",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Mengamati langsung P01 mengatur rapat kelompok lewat WhatsApp di Warkop Idola Keputih pada 17 September 2026 (pesan awal 20.55, rangkuman/kompromi 20.58, pengumuman 21.00, konfirmasi lengkap 21.51). Mulai Q1.03 proyek ini saya kerjakan sendiri.",
      boundary: "Pengamatan berasal dari satu kejadian ketika saya juga menjadi anggota grup dan ikut menyiapkan kerangka pesan. Jeda 51 menit sesudah pengumuman tidak dihitung sebagai waktu kerja yang hilang.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q1-03_Andra-3e0333dd1d2880229aa0e7c76d006b1a",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/The-Context-Evidence-Map-Turn-Observation-into-Evidence-3cc333dd1d288067bafec2a4dcb85b51",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.04",
      challengeName: "Hear the Unsaid",
      title: "User Interview Evidence Pack",
      deliverable: "Three Voices, One Emerging Need (P01, P02, P03)",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Wawancara tatap muka pada 24 September 2026 dengan P01 dan P03 (koordinator) serta P02 (anggota). Temuan utamanya: membalas \"bisa/tersedia\" di chat atau polling belum tentu berarti sepakat hadir pada jadwal final.",
      boundary: "Analisis didasarkan pada catatan wawancara yang dikonfirmasi peserta tanpa rekaman audio verbatim.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q1-04_Mohammad-Ferdinand-Valliandra-3e5333dd1d2880a7a034f90100b6fbd1",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/Three-Voices-One-Emerging-Need-Dengarkan-Ceritanya-Temukan-Kebutuhannya-3cc333dd1d288015b664cca07bfaba25",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.05",
      challengeName: "Decode the Pain",
      title: "The Human Insight Atlas",
      deliverable: "Evidence Library, Affinity Map, Persona Raka & PP01–PP04",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Mengelompokkan temuan observasi dan wawancara ke dalam peta afinitas, persona Raka, empathy map, dan customer journey. PP02 (kelengkapan dan tingkat kepastian jawaban belum terlihat bersama) dipilih sebagai critical pain.",
      boundary: "Raka adalah persona gabungan dari hasil riset, bukan peserta baru. Klaim dampak awal dibatasi lagi pada Q1.06.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q1-05_Mohammad-Ferdinand-Valliandra-3ee333dd1d2880f18066cd2366152ef2",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/The-Human-Insight-Atlas-From-Voices-to-Critical-Pains-3cc333dd1d288036b8d4c8fe491ace48",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.06",
      challengeName: "Prove It Matters",
      title: "Problem Proof Dossier",
      deliverable: "Triangulasi, 5 Whys, Counterevidence & Keputusan Refine",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Memeriksa ulang rumusan masalah lewat triangulasi bukti, 5 Whys terbatas, pemetaan pihak terkait, dan cerita pembanding dari P02. Saya memilih keputusan Refine untuk fokus pada cara koordinator menilai kecukupan respons dan menjelaskan alasan keputusan.",
      boundary: "Cerita lanjutan P02 menunjukkan rapat yang mulai mundur 15–30 menit disebabkan perjalanan dan kegiatan lain, bukan semata menunggu balasan chat.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q1-06_Mohammad-Ferdinand-Valliandra-3f2333dd1d288028b75ed7e10cff1984",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/Problem-Proof-Dossier-From-Pain-to-Proof-Buktikan-Masalahnya-Layak-Diperjuangkan-3cc333dd1d2880bbbfaad448d59eee48",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.07",
      challengeName: "Pitch the Problem",
      title: "Problem Pitch Portfolio",
      deliverable: "Deck 8 Slide, Brief Bukti, Naskah & Video Pitch",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Menyusun presentasi lima menit tentang masalah pengguna dan batas datanya tanpa dulu menawarkan fitur aplikasi, disertai deck 8 slide, problem evidence brief, video pitch, dan catatan Scroll.",
      boundary: "Formulir PDF Q&A, peer assessment, dan revision sheet tersedia di arsip, tetapi masukan eksternal tidak diklaim di luar catatan yang ada.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q1-07-Mohammad-Ferdinand-Valliandra-3f2333dd1d28807fa332e9966d1e96f8",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/Pitch-The-Problem-Make-the-Problem-Impossible-to-Ignore-3cc333dd1d288094b9d3e1b591fb4b69",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.08",
      challengeName: "Shift the Lens",
      title: "The Lens Shift Portfolio",
      deliverable: "Before–After, Assumption Autopsy & Refleksi CPMK 1",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Mencatat perubahan cara pandang dari artefak Q1.02–Q1.07: dari anggapan bahwa masalahnya sekadar mencari waktu kosong menjadi soal ambang kecukupan dan kepastian komitmen jadwal.",
      boundary: "Refleksi disusun dari artefak Q1 yang benar-benar dikerjakan tanpa menambah cerita review dari luar.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q1-08-Mohammad-Ferdinand-Valliandra-3f2333dd1d2880b88cf1ce6896f3a281",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/The-Lens-Shift-Portfolio-Buktikan-bahwa-caramu-melihat-masalah-telah-berubah-3cc333dd1d28800abd3eed5c3d0ce647",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.02",
      challengeName: "Idea Storm",
      title: "Alternative Solution Portfolio",
      deliverable: "6 Alternatif Solusi, Risiko/Asumsi & Matriks Pemilihan",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Membandingkan enam pilihan solusi untuk koordinasi jadwal di WhatsApp, dari protokol pesan ringan sampai papan kesiapan keputusan, beserta manfaat, risiko, dan asumsi masing-masing.",
      boundary: "Koreksi skor pada tahap berikutnya: total skor matriks awal Decision Readiness Board adalah 17/20 (bukan 20/20), sedangkan Confirmation Protocol 19/20.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q2-02_Mohammad-Ferdinand-Valliandra-3fa333dd1d288088b65dfbab3568288e",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/The-Idea-Lab-One-Problem-Many-Solutions-Don-t-Fall-in-Love-with-Your-First-Idea-3cc333dd1d2880d9b55be99aa9c1f036",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.03",
      challengeName: "Make The Bet",
      title: "Solution Bet Dossier",
      deliverable: "Value Proposition, Lean Canvas, Asumsi A1–A12 & Hipotesis H1–H4",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Memilih Decision Readiness Board dengan Confirmation Protocol sebagai aturan pakainya. Dua syarat kelulusan hipotesis H1/A3 terhadap rangkuman chat setara ditetapkan sebelum pengujian dimulai.",
      boundary: "Kanvas nilai dan urutan risiko di tahap ini masih berupa rencana uji, belum bukti manfaat bagi pengguna.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/Q2-03-Solution-Bet-Dossier-4047d157485d804c8976ec54be036b8d",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/The-Bet-Lab-Choose-What-Matters-One-Solution-Clear-Value-Testable-Assumptions-3f6333dd1d2880419d78f527a47692cb",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.04",
      challengeName: "Run The Experiment",
      title: "Experiment Evidence Pack",
      deliverable: "Eksplorasi R1–R3 & Uji Komparatif Skenario K1–K3",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Menjalankan eksplorasi R1–R3 lewat 8 pertanyaan WhatsApp serta perbandingan skenario C dan D pada K1–K3. Ketepatan jawaban sama (3/3 benar di chat dan board) dengan rata-rata waktu terlapor 75 detik di chat dan 40 detik di board.",
      boundary: "R1–R3 dan K1–K3 tidak otomatis terdiri dari enam orang berbeda. Bukti stopwatch mentah, pesan asli, dan kontrol urutan pada seri K belum lengkap.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q2-04-Mohammad-Ferdinand-Valliandra-406333dd1d288041b717f22c09eaf7bd",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/The-Experiment-Lab-Prove-It-with-Evidence-Don-t-Just-Say-It-Works-Show-What-Happened-3f6333dd1d28802e9668d8b87fadafb7",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.05",
      challengeName: "Follow The Signal",
      title: "Evidence-to-Decision Report",
      deliverable: "Evaluasi Target–Aktual, Verdict H1 Inconclusive & Keputusan Pra-MVP",
      status: "Terkumpul · H1 Inconclusive",
      tone: "warn",
      completed: true,
      summary: "Membandingkan hasil Q2.04 dengan syarat ambang Q2.03. Datanya memberi sinyal awal bagi H1, tetapi validasi ditetapkan Inconclusive sehingga diputuskan validasi tambahan sebelum memperluas MVP.",
      boundary: "Status H1 Inconclusive tetap berlaku sampai pengujian ulang dengan pencatatan lengkap dan uji beban pembaruan status (H3) dilakukan.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q2-05-Mohammad-Ferdinand-Valliandra-408333dd1d28808c911bcd891fd740f8",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/The-Decision-Lab-Make-Your-Move-Read-the-Evidence-Own-the-Decision-3f6333dd1d288033a543edfc84d2b0f7",
          kind: "brief"
        },
        {
          label: "Diagram SVG",
          href: "/assets/Q2.05_Ringkasan_Bukti_dan_Keputusan.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.06",
      challengeName: "Lean Checkpoint",
      title: "Lean Evidence Trail (Part B)",
      deliverable: "Peta Kausal Keputusan Q2.02–Q2.05 & Audit Kesiapan Solusi",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Menyusun peta alur keputusan dari masalah yang dipersempit di Q1, koreksi skor Q2.02, taruhan hipotesis Q2.03, pemisahan data R dan K di Q2.04, sampai keputusan validasi tambahan pada Q2.05.",
      boundary: "Isi halaman ini adalah rangkuman proyek sendiri (Part B), bukan pengganti studi kasus baru terpisah dari pengampu.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q2-06-Mohammad-Ferdinand-Valliandra-408333dd1d288061b69effedfcee1779",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/The-Lean-Mastery-Lab-Prove-Your-Thinking-One-New-Case-Five-Skills-Prove-Your-Mastery-3f6333dd1d2880a2aca3e7012bd782ac",
          kind: "brief"
        },
        {
          label: "Diagram SVG",
          href: "/assets/Q2.06_Peta_Jejak_Keputusan.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.07",
      challengeName: "Change Your Mind",
      title: "My Innovation Mindshift",
      deliverable: "Refleksi Pergeseran Lensa Eksperimen & Beban Pembaruan",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Merefleksikan perubahan dari anggapan awal bahwa \"tampilan rapi pasti membantu\" ke pemahaman bahwa angka waktu yang lebih cepat tetap membutuhkan bukti prosedur yang jelas serta uji usaha pembaruan status (H3).",
      boundary: "Refleksi disusun dari catatan Q2.02–Q2.06 tanpa menambah data uji lapangan baru.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q2-07-Mohammad-Ferdinand-Valliandra-408333dd1d28807cb05cef42c01fe4e0",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/My-Innovation-Mindshift-From-Assumption-to-Insight-3f6333dd1d2880b7857bffc0d75474c2",
          kind: "brief"
        },
        {
          label: "Diagram SVG",
          href: "/assets/Q2.07_Peta_Perubahan_Pemahaman.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.02",
      challengeName: "Design The Experience",
      title: "Experience Design Blueprint",
      deliverable: "User Story, Branching User Flow & Prioritas Must Have / Later",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Menyusun satu user story koordinator dan alur pengguna bercabang: klarifikasi Sementara lewat WhatsApp, penetapan Final dengan alasan tertulis, dan tinjau ulang ketika jawaban berubah sesudah Final.",
      boundary: "Blueprint sudah disusun di Notion dan draf Forum Walk in Their Shoes tersedia di folder lokal.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q3-02-Mohammad-Ferdinand-Valliandra-412333dd1d28807195b5eb2df9c20834",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/Experience-Blueprint-Make-Every-Step-Count-Turn-User-Needs-Into-a-Clear-Product-Experience-3f6333dd1d28805b88bce0888dbdf838",
          kind: "brief"
        },
        {
          label: "Diagram User Flow",
          href: "/assets/Q3.02_User_Flow.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.03",
      challengeName: "Sketch The Future",
      title: "First Clickable Prototype Portfolio (Make It Clickable!)",
      deliverable: "Wireframe 6 Keadaan & Prototipe Klik Terisolasi (/q3-03)",
      status: "Aktif di Web · Siap Review",
      tone: "accent",
      completed: true,
      summary: "Membuat wireframe enam tampilan layar dan prototipe klik pada rute /q3-03 untuk menguji pemisahan anggota wajib dan opsional, tahapan Confirmation Protocol, alasan keputusan, dan perubahan sesudah Final.",
      boundary: "Alur dan tampilan sudah diperiksa mandiri di peramban; review langsung bersama peserta luar menjadi langkah evaluasi berikutnya.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/41d7d157485d80909fb6ee7358d153ec",
          kind: "submission"
        },
        {
          label: "Buka Prototipe /q3-03",
          href: "/q3-03",
          kind: "internal"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/Make-It-Clickable-Your-First-Clickable-Prototype-Portfolio-409333dd1d28804caad7c7dd36484ad5",
          kind: "brief"
        },
        {
          label: "Wireframe SVG",
          href: "/assets/Q3.03_Wireframe.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.04",
      challengeName: "Build The Core",
      title: "MVP Core Build Portfolio (Make It Work. Prove It!)",
      deliverable: "Aplikasi Core MVP Persisten (/q3-04-core), Backlog & 7 Uji Internal",
      status: "Aktif di Web · Lulus Uji Internal",
      tone: "good",
      completed: true,
      summary: "Membangun fungsi inti di rute /q3-04-core yang memproses usulan baru dengan validasi input, penyimpanan di localStorage, tautan #snapshot=, perhitungan kesiapan dinamis, dan 7 uji internal (IT-01–IT-07).",
      boundary: "Tujuh skenario lulus pemeriksaan fungsi internal. Hasil uji pengguna tercatat di Q3.06. H1 tetap inconclusive.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/41d7d157485d8059b86bca3ffd96d777",
          kind: "submission"
        },
        {
          label: "Buka Core MVP /q3-04-core",
          href: "/q3-04-core",
          kind: "internal"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/Make-It-Work-Prove-It-Your-MVP-Core-Build-Portfolio-40c333dd1d2880f99705e54a2e6294a5",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.05",
      challengeName: "Meet The Mentor",
      title: "Konsultasi & Review Progres MVP Bersama Mentor",
      deliverable: "Target Output: Mentor Feedback & Improvement Plan",
      status: "Tahap Berikutnya",
      tone: "warn",
      completed: false,
      summary: "Menunjukkan aplikasi /q3-04-core, batas H1 inconclusive, dan rencana uji pengguna kepada mentor untuk mendapat masukan perbaikan.",
      boundary: "Artefak demo tersedia sebagai bahan konsultasi. Pelaksanaan konsultasi dan masukan mentor belum tercatat dalam arsip.",
      links: [
        {
          label: "Brief Dosen",
          href: "",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.06",
      challengeName: "Let The Users Prove It!",
      title: "MVP User Testing Evidence Portfolio",
      deliverable: "Catatan uji, hasil tugas, dan masukan peserta",
      status: "Sesi P01 terdokumentasi",
      tone: "accent",
      completed: true,
      summary: "P01 menyelesaikan tiga dari empat tugas secara mandiri. Pada tugas peninjauan keputusan, P01 meminta klarifikasi sebelum memilih Sementara.",
      boundary: "Bukti berasal dari satu sesi P01. Tangkapan layar walkthrough merupakan pemeriksaan mandiri. H1 tetap inconclusive.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q3-06_Mohammad-Ferdinand-Valliandra-420333dd1d2880bcb9a3cb482912f4d9",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/Let-The-Users-Prove-It-Don-t-Guess-Observe-Capture-The-Evidence-40c333dd1d28800baab7f48e4cb6e1d1",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.07",
      challengeName: "Find The Friction. Prove The Priority!",
      title: "User Friction & Improvement Priority Portfolio",
      deliverable: "Peta hambatan, matriks prioritas, dan backlog",
      status: "Portofolio siap · Progress di Notion",
      tone: "accent",
      completed: true,
      summary: "Menganalisis tiga hambatan dari uji Q3.06. Peninjauan keputusan saat Final belum tersedia diprioritaskan karena merupakan satu-satunya tugas yang memerlukan bantuan.",
      boundary: "Prioritas didasarkan pada satu sesi P01. Status Progress terlihat pada halaman Notion saat diperiksa.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q3-07-Mohammad-Ferdinand-Valliandra-421333dd1d288041a1efe183174e16ec?source=copy_link",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/Find-The-Friction-Prove-The-Priority-From-User-Evidence-to-Smarter-Product-Decisions-40c333dd1d28802293bbd563d91fa63f",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.08",
      challengeName: "Build The Fix. Prove The Impact!",
      title: "Sprint perbaikan dan uji ulang MVP",
      deliverable: "Portofolio sebelum–sesudah, uji fungsi, dan laporan P01",
      status: "Sprint terdokumentasi",
      tone: "accent",
      completed: true,
      summary: "Panel keputusan kini menampilkan siapa yang masih perlu dikonfirmasi, alasan Final belum tersedia, dan opsi Sementara dalam satu tampilan.",
      boundary: "Uji ulang berasal dari laporan tertulis satu peserta yang telah mengenal versi awal. Status submit di myITS belum terverifikasi.",
      links: [
        {
          label: "MVP sprint",
          href: "/q3-08",
          kind: "internal"
        },
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/Q3-08_Mohammad-Ferdinand-Valliandra-42b7d157485d80eda924e365a4024fdd",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/40c333dd1d2880718cbad7ce9fd61789",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.09",
      challengeName: "Ready? Show The Proof!",
      title: "Tinjauan kesiapan dan demo MVP",
      deliverable: "Portofolio kesiapan, demo, dan 11 pemeriksaan fungsi",
      status: "Conditionally Ready",
      tone: "warn",
      completed: true,
      summary: "Alur usulan, klarifikasi, Final, dan tinjau ulang berjalan pada demo dengan data contoh. Keputusan kesiapan mencakup demonstrasi dan uji terbatas.",
      boundary: "Pengujian pada koordinator baru dan konteks nyata masih terbuka. Status submit di myITS belum terverifikasi.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/Q3-09_Mohammad-Ferdinand-Valliandra-42d7d157485d8045800dee159ec9b0f2",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/40c333dd1d288010b9beef321df2ab3e",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.10",
      challengeName: "Prove Your Build!",
      title: "Pembelaan MVP dan jejak keputusan",
      deliverable: "Portofolio Evidence Defense, Scroll, dan Forum",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Merangkum jejak bukti dari penemuan masalah, demo MVP, iterasi panel keputusan, batas kesiapan, serta lima tanya-jawab persiapan.",
      boundary: "Status H1 tetap inconclusive dan kesiapan MVP tetap Conditionally Ready. Penilaian di myITS Classroom belum terverifikasi.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/Q3-10-Mohammad-Ferdinand-Valliandra-43b7d157485d80f0b0a8c0c3646ede26?source=copy_link",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/377333dd1d2880dc8672c06d5aed5615",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.11",
      challengeName: "The Growth Behind The Build!",
      title: "Refleksi proses pembangunan",
      deliverable: "Portofolio Growth Retrospective, Scroll, dan Forum",
      status: "Terkumpul · Notion",
      tone: "good",
      completed: true,
      summary: "Membahas tiga momen yang mengubah cara menilai rancangan, memprioritaskan hambatan, dan mendokumentasikan bukti, disertai tiga komitmen lanjutan.",
      boundary: "Refleksi disusun dari jejak nyata Q3.02–Q3.09 dengan adaptasi pengerjaan individu. Penilaian di myITS Classroom belum terverifikasi.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/Q3-11-Mohammad-Ferdinand-Valliandra-43b7d157485d80949060e45dd2741e8d?source=copy_link",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/377333dd1d2880d09d5fdc2cf13e5483",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q5",
      code: "Q5.02",
      challengeName: "Prove Your Mastery",
      title: "The Mastery Arena: From Evidence to Impact!",
      deliverable: "Laporan keputusan inovasi berbasis bukti · EAS individu",
      status: "Dikerjakan · Notion",
      tone: "good",
      completed: true,
      summary: "Evaluasi Decision Readiness Board melalui empat CPMK: Discover, Validate, Build, dan Transform.",
      boundary: "Halaman EAS di Notion telah dicocokkan dengan tugas dan identitas. Status pengumpulan dan penilaian di myITS Classroom belum terverifikasi.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/idits/Q5-02_5026231159_Mohammad-Ferdinand-Valliandra-436333dd1d2880a988edc13a73b839ba",
          kind: "submission"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/The-Mastery-Arena-From-Evidence-to-Impact-3f6333dd1d2880ec9ac0eb0dc22d03c0",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q5",
      code: "Q5.03",
      challengeName: "My Changemaker Story",
      title: "The Person I've Become!",
      deliverable: "Video refleksi individu 4 menit 50 detik, Scroll, dan Forum",
      status: "Terkumpul · Notion & Video",
      tone: "good",
      completed: true,
      summary: "Video refleksi 4 menit 50 detik (wajah dan suara sendiri) disertai ringkasan lima bagian cerita, peta perubahan diri, dan artefak autentik Q1–Q5.",
      boundary: "Video refleksi sudah diunggah ke YouTube dan ditautkan di Notion. Status penilaian di myITS Classroom belum terverifikasi.",
      links: [
        {
          label: "Pengumpulan Notion",
          href: "https://app.notion.com/p/Q5-03-Mohammad-Ferdinand-Valliandra-43b7d157485d80f7a1c1efc3db0d8091?source=copy_link",
          kind: "submission"
        },
        {
          label: "Video YouTube",
          href: "https://youtu.be/_kJcdmRPDSY",
          kind: "artifact"
        },
        {
          label: "Brief Dosen",
          href: "https://idits.notion.site/377333dd1d28806ab136eb410b01b546",
          kind: "brief"
        }
      ]
    }
  ],
  en: [
    {
      phase: "Q1",
      code: "Q1.02",
      challengeName: "Scan the Signals",
      title: "Reality Signal Map",
      deliverable: "10 Everyday Friction Signals & Top 3 Priorities",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Mapped 10 everyday friction signals with Muhammad Faiz Roihan (Faiz S01–S05; I handled S06–S10). Signal S07 on repeated WhatsApp group scheduling became the focus for field study.",
      boundary: "Initial scores and time estimates were early screening heuristics, not proof of demand for a new app.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q1-02-Mohammad-Ferdinand-Valliandra-3da333dd1d28801b99dcd81131812385",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/C-Zone-Q1-02-Turn-Signals-into-Evidence-3ca333dd1d2880b59d71cc6a33f6e9d1",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.03",
      challengeName: "Enter Their World",
      title: "User Context Observation Pack",
      deliverable: "Contextual Observation, Activity Flow & Context Map",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Observed P01 coordinating a student group meeting on WhatsApp at Warkop Idola Keputih on Sep 17, 2026 (initial message 20:55, summary/compromise 20:58, announcement 21:00, full confirmation 21:51). I worked individually from Q1.03 onward.",
      boundary: "Single observed episode where I was part of the group and helped draft the opening message. The 51-minute gap after the announcement is not counted as lost work time.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q1-03_Andra-3e0333dd1d2880229aa0e7c76d006b1a",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/The-Context-Evidence-Map-Turn-Observation-into-Evidence-3cc333dd1d288067bafec2a4dcb85b51",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.04",
      challengeName: "Hear the Unsaid",
      title: "User Interview Evidence Pack",
      deliverable: "Three Voices, One Emerging Need (P01, P02, P03)",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "In-person interviews on Sep 24, 2026 with P01 and P03 (coordinators) and P02 (member). Main finding: replying \"available\" in chat or polls does not automatically mean someone is committed to a final slot.",
      boundary: "Based on participant-confirmed interview notes rather than verbatim audio transcripts.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q1-04_Mohammad-Ferdinand-Valliandra-3e5333dd1d2880a7a034f90100b6fbd1",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/Three-Voices-One-Emerging-Need-Dengarkan-Ceritanya-Temukan-Kebutuhannya-3cc333dd1d288015b664cca07bfaba25",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.05",
      challengeName: "Decode the Pain",
      title: "The Human Insight Atlas",
      deliverable: "Evidence Library, Affinity Map, Persona Raka & PP01–PP04",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Grouped observation and interview findings into an affinity map, composite persona Raka, empathy map, and user journey. PP02 (response completeness and certainty are not visible together) was selected as the critical pain.",
      boundary: "Raka is a composite persona from the research notes, not a new participant. Early impact claims were narrowed later in Q1.06.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q1-05_Mohammad-Ferdinand-Valliandra-3ee333dd1d2880f18066cd2366152ef2",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/The-Human-Insight-Atlas-From-Voices-to-Critical-Pains-3cc333dd1d288036b8d4c8fe491ace48",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.06",
      challengeName: "Prove It Matters",
      title: "Problem Proof Dossier",
      deliverable: "Triangulation, 5 Whys, Counterevidence & Refine Decision",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Checked the problem statement through triangulation, a bounded 5 Whys, stakeholder mapping, and P02 counterevidence. Chose Refine to focus on how coordinators judge whether responses are enough and explain their decision.",
      boundary: "P02’s follow-up story linked 15–30 minute meeting delays to commuting and prior activities rather than waiting on chat replies.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q1-06_Mohammad-Ferdinand-Valliandra-3f2333dd1d288028b75ed7e10cff1984",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/Problem-Proof-Dossier-From-Pain-to-Proof-Buktikan-Masalahnya-Layak-Diperjuangkan-3cc333dd1d2880bbbfaad448d59eee48",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.07",
      challengeName: "Pitch the Problem",
      title: "Problem Pitch Portfolio",
      deliverable: "8-Slide Deck, Evidence Brief, Script & Video Pitch",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Prepared a five-minute pitch focused on user evidence and data limits without jumping to app features, along with an 8-slide deck, problem evidence brief, video recording, and individual Scroll log.",
      boundary: "Blank companion PDF forms for Q&A, peer assessment, and revision sheet exist locally; no external review feedback is claimed beyond the archive.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q1-07-Mohammad-Ferdinand-Valliandra-3f2333dd1d28807fa332e9966d1e96f8",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/Pitch-The-Problem-Make-the-Problem-Impossible-to-Ignore-3cc333dd1d288094b9d3e1b591fb4b69",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q1",
      code: "Q1.08",
      challengeName: "Shift the Lens",
      title: "The Lens Shift Portfolio",
      deliverable: "Before–After, Assumption Autopsy & CPMK 1 Reflection",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Traced how my view of the problem changed across Q1.02–Q1.07: moving from \"finding empty calendar slots\" to understanding when replies are certain enough to commit.",
      boundary: "Based on my own Q1 artifacts without adding fabricated external review conversations.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q1-08-Mohammad-Ferdinand-Valliandra-3f2333dd1d2880b88cf1ce6896f3a281",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/The-Lens-Shift-Portfolio-Buktikan-bahwa-caramu-melihat-masalah-telah-berubah-3cc333dd1d28800abd3eed5c3d0ce647",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.02",
      challengeName: "Idea Storm",
      title: "Alternative Solution Portfolio",
      deliverable: "6 Solution Alternatives, Risks/Assumptions & Selection Matrix",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Compared six options for WhatsApp schedule coordination, from simple chat protocols to a readiness board, weighing the benefits, risks, and assumptions of each.",
      boundary: "Score correction noted later: Decision Readiness Board’s matrix score is 17/20 (not 20/20), while Confirmation Protocol scored 19/20.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q2-02_Mohammad-Ferdinand-Valliandra-3fa333dd1d288088b65dfbab3568288e",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/The-Idea-Lab-One-Problem-Many-Solutions-Don-t-Fall-in-Love-with-Your-First-Idea-3cc333dd1d2880d9b55be99aa9c1f036",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.03",
      challengeName: "Make The Bet",
      title: "Solution Bet Dossier",
      deliverable: "Value Proposition, Lean Canvas, Assumptions A1–A12 & Hypotheses H1–H4",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Selected Decision Readiness Board with Confirmation Protocol as its operating rule. Set two pass criteria for hypothesis H1/A3 against an equivalent chat summary before running the test.",
      boundary: "Canvas entries and risk scores here are pre-test assumptions, not validated user value.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/Q2-03-Solution-Bet-Dossier-4047d157485d804c8976ec54be036b8d",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/The-Bet-Lab-Choose-What-Matters-One-Solution-Clear-Value-Testable-Assumptions-3f6333dd1d2880419d78f527a47692cb",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.04",
      challengeName: "Run The Experiment",
      title: "Experiment Evidence Pack",
      deliverable: "R1–R3 Exploration & K1–K3 Paired Scenario Comparison",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Ran exploratory R1–R3 prompts (8 WhatsApp questions) and paired scenario comparisons K1–K3 (scenarios C and D). Accuracy was equal (3/3 right on both chat and board), with reported average reading time of 75s on chat vs 40s on board.",
      boundary: "R1–R3 and K1–K3 are not automatically six different people. Raw stopwatch logs, original messages, and sequence controls in series K were incomplete.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q2-04-Mohammad-Ferdinand-Valliandra-406333dd1d288041b717f22c09eaf7bd",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/The-Experiment-Lab-Prove-It-with-Evidence-Don-t-Just-Say-It-Works-Show-What-Happened-3f6333dd1d28802e9668d8b87fadafb7",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.05",
      challengeName: "Follow The Signal",
      title: "Evidence-to-Decision Report",
      deliverable: "Target-vs-Actual Audit, H1 Inconclusive Verdict & Pre-MVP Decision",
      status: "Submitted · H1 Inconclusive",
      tone: "warn",
      completed: true,
      summary: "Checked Q2.04 data against the Q2.03 criteria. The numbers gave an early signal for H1, but incomplete test logs kept the verdict Inconclusive and pointed to more validation before expanding the MVP.",
      boundary: "H1 remains Inconclusive until a fully logged retest and a status-update burden test (H3) are run.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q2-05-Mohammad-Ferdinand-Valliandra-408333dd1d28808c911bcd891fd740f8",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/The-Decision-Lab-Make-Your-Move-Read-the-Evidence-Own-the-Decision-3f6333dd1d288033a543edfc84d2b0f7",
          kind: "brief"
        },
        {
          label: "Vector SVG",
          href: "/assets/Q2.05_Ringkasan_Bukti_dan_Keputusan.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.06",
      challengeName: "Lean Checkpoint",
      title: "Lean Evidence Trail (Part B)",
      deliverable: "Causal Decision Map Q2.02–Q2.05 & Readiness Audit",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Linked the narrowed Q1 problem, Q2.02 score correction, Q2.03 hypothesis bet, R vs K split in Q2.04, and Q2.05 decision into one reasoning map.",
      boundary: "Covers Part B of my own project trail rather than a separate new case assigned by the instructor.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q2-06-Mohammad-Ferdinand-Valliandra-408333dd1d288061b69effedfcee1779",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/The-Lean-Mastery-Lab-Prove-Your-Thinking-One-New-Case-Five-Skills-Prove-Your-Mastery-3f6333dd1d2880a2aca3e7012bd782ac",
          kind: "brief"
        },
        {
          label: "Vector SVG",
          href: "/assets/Q2.06_Peta_Jejak_Keputusan.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q2",
      code: "Q2.07",
      challengeName: "Change Your Mind",
      title: "My Innovation Mindshift",
      deliverable: "Critical Reflection on Instrument Quality & Update Cost",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Reflected on moving from assuming \"a tidy layout automatically helps\" to requiring complete test logs and weighing reading ease against manual update effort (H3).",
      boundary: "Based on Q2.02–Q2.06 records with no new field tests.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q2-07-Mohammad-Ferdinand-Valliandra-408333dd1d28807cb05cef42c01fe4e0",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/My-Innovation-Mindshift-From-Assumption-to-Insight-3f6333dd1d2880b7857bffc0d75474c2",
          kind: "brief"
        },
        {
          label: "Vector SVG",
          href: "/assets/Q2.07_Peta_Perubahan_Pemahaman.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.02",
      challengeName: "Design The Experience",
      title: "Experience Design Blueprint",
      deliverable: "Coordinator User Story, Branching Flow & Must-Have Scope",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Turned coordinator needs into one user story and a branching flow separating Provisional WhatsApp follow-up, coordinator finalization with a written reason, and post-final re-review.",
      boundary: "The Notion blueprint is in place and the Walk in Their Shoes forum draft is ready locally.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q3-02-Mohammad-Ferdinand-Valliandra-412333dd1d28807195b5eb2df9c20834",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/Experience-Blueprint-Make-Every-Step-Count-Turn-User-Needs-Into-a-Clear-Product-Experience-3f6333dd1d28805b88bce0888dbdf838",
          kind: "brief"
        },
        {
          label: "User Flow SVG",
          href: "/assets/Q3.02_User_Flow.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.03",
      challengeName: "Sketch The Future",
      title: "First Clickable Prototype Portfolio (Make It Clickable!)",
      deliverable: "6-State Wireframe & Isolated Clickable Prototype (/q3-03)",
      status: "Live on Web · Ready for Review",
      tone: "accent",
      completed: true,
      summary: "Built a six-state wireframe and a clickable prototype on /q3-03 to test required vs optional grouping, Confirmation Protocol stages, coordinator reasons, and post-final changes.",
      boundary: "Flows and layout were verified in the browser; unguided participant review comes in the next evaluation step.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/41d7d157485d80909fb6ee7358d153ec",
          kind: "submission"
        },
        {
          label: "Launch Prototype /q3-03",
          href: "/q3-03",
          kind: "internal"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/Make-It-Clickable-Your-First-Clickable-Prototype-Portfolio-409333dd1d28804caad7c7dd36484ad5",
          kind: "brief"
        },
        {
          label: "Wireframe SVG",
          href: "/assets/Q3.03_Wireframe.svg",
          kind: "artifact"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.04",
      challengeName: "Build The Core",
      title: "MVP Core Build Portfolio (Make It Work. Prove It!)",
      deliverable: "Persistent Core MVP (/q3-04-core), Sprint Backlog & 7 Internal Tests",
      status: "Live on Web · Internal Tests Passed",
      tone: "good",
      completed: true,
      summary: "Built the working core on /q3-04-core for creating new proposals with input validation, localStorage persistence, #snapshot= link sharing, dynamic readiness checks, and 7 internal tests (IT-01–IT-07).",
      boundary: "Seven scenarios passed internal functional checks. Q3.06 documents participant testing. H1 remains inconclusive.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/41d7d157485d8059b86bca3ffd96d777",
          kind: "submission"
        },
        {
          label: "Launch Core MVP /q3-04-core",
          href: "/q3-04-core",
          kind: "internal"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/Make-It-Work-Prove-It-Your-MVP-Core-Build-Portfolio-40c333dd1d2880f99705e54a2e6294a5",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.05",
      challengeName: "Meet The Mentor",
      title: "Mentor Consultation & Core MVP Review",
      deliverable: "Target Output: Mentor Feedback & Improvement Plan",
      status: "Next Milestone",
      tone: "warn",
      completed: false,
      summary: "Walk through the /q3-04-core build, H1 inconclusive limits, and upcoming user-testing plan with a mentor to get feedback before testing.",
      boundary: "Demo artifacts are available for the consultation. The archive has yet to record a mentor meeting or feedback.",
      links: [
        {
          label: "Lecturer Brief",
          href: "",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.06",
      challengeName: "Let The Users Prove It!",
      title: "MVP User Testing Evidence Portfolio",
      deliverable: "Test notes, task outcomes, and participant feedback",
      status: "P01 session documented",
      tone: "accent",
      completed: true,
      summary: "P01 completed three of four tasks independently. During decision review, P01 requested clarification before choosing Provisional.",
      boundary: "Evidence comes from one P01 session. Walkthrough screenshots come from internal checks. H1 remains inconclusive.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q3-06_Mohammad-Ferdinand-Valliandra-420333dd1d2880bcb9a3cb482912f4d9",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/Let-The-Users-Prove-It-Don-t-Guess-Observe-Capture-The-Evidence-40c333dd1d28800baab7f48e4cb6e1d1",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.07",
      challengeName: "Find The Friction. Prove The Priority!",
      title: "User Friction & Improvement Priority Portfolio",
      deliverable: "Friction map, priority matrix, and improvement backlog",
      status: "Portfolio ready · Progress in Notion",
      tone: "accent",
      completed: true,
      summary: "Analyzed three friction points from Q3.06. Reviewing a decision while Final was unavailable took priority because it was the only task that required assistance.",
      boundary: "Priorities draw on one P01 session. The Notion page showed Progress when checked.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q3-07-Mohammad-Ferdinand-Valliandra-421333dd1d288041a1efe183174e16ec?source=copy_link",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/Find-The-Friction-Prove-The-Priority-From-User-Evidence-to-Smarter-Product-Decisions-40c333dd1d28802293bbd563d91fa63f",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.08",
      challengeName: "Build The Fix. Prove The Impact!",
      title: "MVP Improvement Sprint and Retest",
      deliverable: "Before-and-after portfolio, functional checks, and P01’s report",
      status: "Sprint documented",
      tone: "accent",
      completed: true,
      summary: "The decision panel now shows who still needs to confirm, why Final is unavailable, and the Provisional action together.",
      boundary: "The retest comes from a written report by one participant familiar with the original version. myITS submission is unverified.",
      links: [
        {
          label: "Sprint MVP",
          href: "/q3-08",
          kind: "internal"
        },
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/Q3-08_Mohammad-Ferdinand-Valliandra-42b7d157485d80eda924e365a4024fdd",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/40c333dd1d2880718cbad7ce9fd61789",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.09",
      challengeName: "Ready? Show The Proof!",
      title: "MVP Readiness Review and Demo",
      deliverable: "Readiness portfolio, demo, and 11 functional checks",
      status: "Conditionally Ready",
      tone: "warn",
      completed: true,
      summary: "The sample-data demo covers proposal, clarification, finalization, and review. The readiness decision covers demonstration and limited testing.",
      boundary: "Testing with new coordinators in real settings is still pending. myITS submission is unverified.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/Q3-09_Mohammad-Ferdinand-Valliandra-42d7d157485d8045800dee159ec9b0f2",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/40c333dd1d288010b9beef321df2ab3e",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.10",
      challengeName: "Prove Your Build!",
      title: "MVP Evidence and Decision Defense",
      deliverable: "Evidence Defense Portfolio, Scroll, and Forum",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Covers the evidence trail from problem discovery, MVP demo, decision panel iteration, readiness limits, and five practice Q&As.",
      boundary: "H1 remains inconclusive and MVP readiness stays Conditionally Ready. Grading in myITS Classroom is unverified.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/Q3-10-Mohammad-Ferdinand-Valliandra-43b7d157485d80f0b0a8c0c3646ede26?source=copy_link",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/377333dd1d2880dc8672c06d5aed5615",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q3",
      code: "Q3.11",
      challengeName: "The Growth Behind The Build!",
      title: "Growth Retrospective",
      deliverable: "Growth Retrospective Portfolio, Scroll, and Forum",
      status: "Submitted · Notion",
      tone: "good",
      completed: true,
      summary: "Describes three moments that changed how I evaluate designs, prioritize friction, and document evidence, followed by three next commitments.",
      boundary: "Reflection draws on the Q3.02–Q3.09 record adapted for individual work. Grading in myITS Classroom is unverified.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/Q3-11-Mohammad-Ferdinand-Valliandra-43b7d157485d80949060e45dd2741e8d?source=copy_link",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/377333dd1d2880d09d5fdc2cf13e5483",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q5",
      code: "Q5.02",
      challengeName: "Prove Your Mastery",
      title: "The Mastery Arena: From Evidence to Impact!",
      deliverable: "Evidence-Based Innovation Decision Report · Individual Final Exam",
      status: "Work completed · Notion",
      tone: "good",
      completed: true,
      summary: "Evaluation of the Decision Readiness Board across four course learning outcomes: Discover, Validate, Build, and Transform.",
      boundary: "The Notion page was matched to the assignment and student. Submission and grading in myITS Classroom have yet to be verified.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/idits/Q5-02_5026231159_Mohammad-Ferdinand-Valliandra-436333dd1d2880a988edc13a73b839ba",
          kind: "submission"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/The-Mastery-Arena-From-Evidence-to-Impact-3f6333dd1d2880ec9ac0eb0dc22d03c0",
          kind: "brief"
        }
      ]
    },
    {
      phase: "Q5",
      code: "Q5.03",
      challengeName: "My Changemaker Story",
      title: "The Person I've Become!",
      deliverable: "Individual 4m50s reflection video, Scroll, and Forum",
      status: "Submitted · Notion & Video",
      tone: "good",
      completed: true,
      summary: "A 4-minute-50-second personal reflection video alongside a five-part story summary, transformation map, and authentic Q1–Q5 project artifacts.",
      boundary: "The reflection video is published on YouTube and linked in Notion. Grading in myITS Classroom is unverified.",
      links: [
        {
          label: "Notion Submission",
          href: "https://app.notion.com/p/Q5-03-Mohammad-Ferdinand-Valliandra-43b7d157485d80f7a1c1efc3db0d8091?source=copy_link",
          kind: "submission"
        },
        {
          label: "YouTube Video",
          href: "https://youtu.be/_kJcdmRPDSY",
          kind: "artifact"
        },
        {
          label: "Lecturer Brief",
          href: "https://idits.notion.site/377333dd1d28806ab136eb410b01b546",
          kind: "brief"
        }
      ]
    }
  ]
};
