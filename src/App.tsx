import { ChangeEvent, ReactNode, useMemo, useRef, useState } from "react";

type Page =
  | "dashboard"
  | "upload"
  | "validation"
  | "generation"
  | "review"
  | "download"
  | "library"
  | "history"
  | "templates"
  | "settings";

type IconName =
  | "grid"
  | "plus"
  | "library"
  | "review"
  | "sparkles"
  | "settings"
  | "search"
  | "bell"
  | "arrow"
  | "file"
  | "clock"
  | "check"
  | "edit"
  | "filter"
  | "chevron"
  | "info"
  | "save"
  | "more"
  | "user"
  | "upload"
  | "trash"
  | "download"
  | "warning"
  | "lock"
  | "calendar";

const iconPaths: Record<IconName, ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  library: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
    </>
  ),
  review: (
    <>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3-1.2 3.3a3 3 0 0 1-1.8 1.8L5.7 9.3 9 10.5a3 3 0 0 1 1.8 1.8L12 15.6l1.2-3.3a3 3 0 0 1 1.8-1.8l3.3-1.2L15 8.1a3 3 0 0 1-1.8-1.8L12 3Z" />
      <path d="m19 16-.6 1.6a2 2 0 0 1-1.2 1.2l-1.6.6 1.6.6a2 2 0 0 1 1.2 1.2L19 23l.6-1.8a2 2 0 0 1 1.2-1.2l1.6-.6-1.6-.6a2 2 0 0 1-1.2-1.2L19 16Z" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34A1.7 1.7 0 0 0 14 20.93V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63 1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9 1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
    </>
  ),
  filter: <path d="M4 5h16M7 12h10M10 19h4" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  save: (
    <>
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
      <path d="M17 21v-8H7v8M7 3v5h8" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V4M7 9l5-5 5 5" />
      <path d="M5 20h14" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v12M7 11l5 5 5-5" />
      <path d="M5 20h14" />
    </>
  ),
  warning: (
    <>
      <path d="M12 3 2.5 20h19L12 3Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
};

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  disabled,
  type = "button",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  icon?: IconName;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick} disabled={disabled} type={type}>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>;
}

function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "success" | "warning" | "danger" | "neutral" | "info";
}) {
  return (
    <span className={`state-badge state-${tone}`}>
      <span />
      {children}
    </span>
  );
}

function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

const workflow = [
  "Unggah Fact Sheet",
  "Validasi Data",
  "Generate PK",
  "Review 37 Bagian",
  "Setujui & Unduh",
];

function WorkflowBar({ active }: { active: number }) {
  return (
    <div className="workflow-bar">
      {workflow.map((label, index) => (
        <div
          className={`flow-item ${index < active ? "done" : ""} ${index === active ? "active" : ""}`}
          key={label}
        >
          <span>{index < active ? <Icon name="check" size={13} /> : index + 1}</span>
          <b>{label}</b>
          {index < workflow.length - 1 && <i />}
        </div>
      ))}
    </div>
  );
}

const sections = [
  "Klasifikasi Fakta & Tingkat Kepercayaan",
  "Executive Summary",
  "Identitas Produk & Nomenklatur",
  "Sinonim, Alias & Typo Mapping",
  "Spesifikasi Teknis",
  "Varian & Panduan Pemilihan",
  "Packaging & Logistik",
  "Data Dinamis (Ambil dari Sistem)",
  "Data Gaps (Kesenjangan Data)",
  "Deskripsi Produk Lengkap",
  "Fungsi Utama & Prinsip Kerja",
  "Keunggulan Produk & Batasan",
  "Target Persona",
  "Kendala & Pain Points",
  "Trigger Words (Kata Kunci Pemicu)",
  "Cara Penggunaan & Best Practice",
  "Perawatan & Penyimpanan",
  "Keselamatan & Alat Pelindung Diri (APD)",
  "Batasan & Salah Pakai",
  "Troubleshooting & Penanganan Masalah",
  "Decision Tree & Recommendation Matrix",
  "Intent Mapping & Entity Extraction",
  "FAQ",
  "Objection Handling",
  "Cross-sell (Produk Pelengkap)",
  "Sales Playbook",
  "Script WhatsApp - Edukatif Singkat",
  "Script WhatsApp - Berdasarkan Masalah",
  "Script WhatsApp - Toko Bangunan",
  "Script WhatsApp - Kontraktor/Proyek",
  "Script WhatsApp - Follow-up & Reaktivasi",
  "Script Telemarketing",
  "Contoh Percakapan Lengkap",
  "Contoh Percakapan Kasus Sulit",
  "AI Response Rules & Negative Knowledge",
  "Escalation & Human Handoff",
  "Glossary & Quick Reference",
];

const documents = [
  {
    name: "PK AquaFlow PVC Pressure Pipe PN10",
    product: "AquaFlow PVC Pressure Pipe PN10",
    uploaded: "18 Jun 2025",
    version: "v1.2",
    status: "Menunggu Approval",
    validation: "Perlu review",
    progress: 100,
  },
  {
    name: "PK BuildPro Portland Cement Type I",
    product: "BuildPro Portland Cement Type I",
    uploaded: "16 Jun 2025",
    version: "v2.0",
    status: "Disetujui",
    validation: "Tervalidasi",
    progress: 100,
  },
  {
    name: "PK LumiStone Porcelain Tile 60×60",
    product: "LumiStone Porcelain Tile 60×60",
    uploaded: "14 Jun 2025",
    version: "v1.0",
    status: "Validasi Data",
    validation: "2 konflik",
    progress: 34,
  },
  {
    name: "PK HydroCore HDPE Pipe 110mm",
    product: "HydroCore HDPE Pipe 110mm",
    uploaded: "10 Jun 2025",
    version: "v1.1",
    status: "Disetujui",
    validation: "Tervalidasi",
    progress: 100,
  },
  {
    name: "PK TerraClay Roof Tile Classic",
    product: "TerraClay Roof Tile Classic",
    uploaded: "08 Jun 2025",
    version: "v0.8",
    status: "Draft Review",
    validation: "4 data kosong",
    progress: 82,
  },
];

function Dashboard({ go }: { go: (page: Page) => void }) {
  return (
    <>
      <div className="welcome">
        <div>
          <span className="eyebrow">PRODUCT KNOWLEDGE WORKSPACE</span>
          <h1>Selamat datang di PK Studio</h1>
          <p>Buat dokumen PK terstruktur dari satu Product Fact Sheet.</p>
        </div>
        <Button icon="plus" onClick={() => go("upload")}>
          Buat PK Baru
        </Button>
      </div>
      <div className="stats-grid">
        {[
          ["Total Dokumen PK", "128", "12 dibuat bulan ini", "file"],
          ["Menunggu Validasi", "7", "Perlu perhatian Anda", "warning"],
          ["Dalam Review", "14", "5 siap disetujui", "review"],
          ["PK Disetujui", "96", "8 selesai bulan ini", "check"],
        ].map(([label, value, note, icon]) => (
          <Card className="stat-card" key={label}>
            <div className="stat-icon blue">
              <Icon name={icon as IconName} />
            </div>
            <div>
              <p>{label}</p>
              <strong>{value}</strong>
              <small>{note}</small>
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <div className="card-header">
          <div>
            <h2>Aktivitas generasi terbaru</h2>
            <p>Status unggahan, validasi, dan persetujuan PK terbaru.</p>
          </div>
          <button className="text-button" onClick={() => go("history")}>
            Lihat semua riwayat <Icon name="arrow" size={15} />
          </button>
        </div>
        <DocumentTable rows={documents.slice(0, 4)} go={go} compact />
      </Card>
      <div className="workflow-card">
        <div className="workflow-intro">
          <span>
            <Icon name="sparkles" />
          </span>
          <div>
            <h3>Alur PK Studio</h3>
            <p>Satu sumber, 37 bagian, dengan kontrol manusia.</p>
          </div>
        </div>
        {workflow.map((item, i) => (
          <div className="workflow-step" key={item}>
            <b>{i + 1}</b>
            <span>{item}</span>
            {i < 4 && <Icon name="chevron" size={14} />}
          </div>
        ))}
      </div>
    </>
  );
}

function UploadPage({
  go,
  file,
  setFile,
}: {
  go: (page: Page) => void;
  file: { name: string; size: string } | null;
  setFile: (file: { name: string; size: string } | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const picked = event.target.files?.[0];
    if (!picked) return;
    const extension = picked.name.split(".").pop()?.toLowerCase();
    if (extension !== "docx" && extension !== "md") return;
    setFile({ name: picked.name, size: `${(picked.size / 1024).toFixed(1)} KB` });
  };
  return (
    <>
      <PageHeading
        title="Buat Product Knowledge Baru"
        description="Mulai dengan mengunggah Product Fact Sheet yang sudah diisi."
        action={
          <div className="step-pill">
            <span>LANGKAH 1 DARI 5</span>
            <b>Unggah Fact Sheet</b>
          </div>
        }
      />
      <WorkflowBar active={0} />
      <div className="upload-layout">
        <Card className="upload-card">
          <div className="upload-title">
            <span>
              <Icon name="upload" />
            </span>
            <div>
              <h2>Unggah Product Fact Sheet</h2>
              <p>Hanya dokumen TEMPLATE-1-lembar-fakta yang diperlukan.</p>
            </div>
          </div>
          {!file ? (
            <button className="drop-zone" onClick={() => inputRef.current?.click()}>
              <span>
                <Icon name="upload" size={22} />
              </span>
              <strong>Pilih file atau letakkan di area ini</strong>
              <p>Format DOCX atau Markdown (.md), maksimal 10 MB</p>
              <small>Pilih Product Fact Sheet</small>
            </button>
          ) : (
            <div className="uploaded-file">
              <span className="file-tile">
                <Icon name="file" />
              </span>
              <div>
                <strong>{file.name}</strong>
                <p>{file.size} · DOCX</p>
                <Badge tone="success">Siap divalidasi</Badge>
              </div>
              <div className="file-actions">
                <button onClick={() => inputRef.current?.click()}>
                  <Icon name="upload" size={15} /> Ganti
                </button>
                <button onClick={() => setFile(null)}>
                  <Icon name="trash" size={15} /> Hapus
                </button>
              </div>
            </div>
          )}
          <input
            ref={inputRef}
            className="hidden-input"
            type="file"
            accept=".docx,.md"
            onChange={handleFile}
          />
          <div className="prototype-callout">
            <Icon name="info" />
            <div>
              <strong>State prototipe</strong>
              <p>
                Antarmuka ini mensimulasikan pembacaan file. Belum ada proses ekstraksi dokumen atau
                layanan AI yang terhubung.
              </p>
            </div>
          </div>
          <div className="form-actions">
            <Button variant="secondary" onClick={() => go("dashboard")}>
              Batal
            </Button>
            <Button icon="arrow" disabled={!file} onClick={() => go("validation")}>
              Lanjut ke Validasi
            </Button>
          </div>
        </Card>
        <aside className="upload-side">
          <Card>
            <span className="side-icon">
              <Icon name="lock" />
            </span>
            <h2>Template PK sudah tersedia</h2>
            <p>
              PK Studio selalu menggunakan <b>TEMPLATE-2-PK-37-BAGIAN</b> sebagai struktur output
              tetap.
            </p>
            <ul>
              <li>
                <Icon name="check" size={14} /> Tidak perlu unggah template PK
              </li>
              <li>
                <Icon name="check" size={14} /> 37 bagian dalam urutan baku
              </li>
              <li>
                <Icon name="check" size={14} /> Dikelola khusus administrator
              </li>
            </ul>
          </Card>
          <Card className="fact-sheet-guide">
            <h2>Isi Fact Sheet</h2>
            <p>
              Dokumen sumber mencakup 10 kelompok informasi produk, termasuk sumber wajib dan data
              yang belum ditemukan.
            </p>
            <div>
              <span>10</span>
              <small>bagian terstruktur</small>
            </div>
          </Card>
        </aside>
      </div>
    </>
  );
}

const initialFacts = [
  {
    title: "Identitas",
    value:
      "AquaFlow PVC Pressure Pipe PN10\nSKU pada header: AFP-PVC-110-PN10\nSKU pada tabel: AFP-PVC-P110-10",
    status: "Konflik informasi",
    tone: "danger" as const,
  },
  {
    title: "Deskripsi",
    value:
      "Pipa uPVC untuk distribusi air bertekanan pada bangunan, irigasi, dan fasilitas komersial.",
    status: "Lengkap",
    tone: "success" as const,
  },
  {
    title: "Ukuran / Varian",
    value: "Diameter luar 110 mm · panjang 6 m · warna abu-abu gelap",
    status: "Lengkap",
    tone: "success" as const,
  },
  {
    title: "Kemasan & Satuan Jual",
    value: "Dijual per batang, panjang 6 meter. Informasi bundle: BELUM DIKETAHUI.",
    status: "Tidak lengkap",
    tone: "warning" as const,
  },
  {
    title: "Aplikasi / Untuk Apa Dipakai",
    value: "Distribusi air bersih, jaringan irigasi, dan building services.",
    status: "Lengkap",
    tone: "success" as const,
  },
  {
    title: "Spesifikasi Teknis",
    value: "Tekanan nominal: 10 bar\nKetebalan dinding: 4,2 mm\nStandar produk: ISO 1452",
    status: "Perlu review manusia",
    tone: "info" as const,
  },
  {
    title: "Keunggulan",
    value: "Tahan korosi, ringan, permukaan internal halus, dan perawatan rendah.",
    status: "Lengkap",
    tone: "success" as const,
  },
  {
    title: "Pertanyaan yang Mungkin Ditanyakan Customer",
    value: "Apakah aman untuk air minum? Fitting apa yang kompatibel? Berapa radius tekuk?",
    status: "Lengkap",
    tone: "success" as const,
  },
  {
    title: "SUMBER — WAJIB DIISI",
    value: "AquaFlow Technical Data Sheet AFP-PVC-PN10, Rev. 3 (2025), halaman 2–4.",
    status: "Lengkap",
    tone: "success" as const,
  },
  {
    title: "Data yang Tidak Ketemu",
    value: "Sertifikasi air minum, suhu operasi maksimum, jumlah batang per bundle.",
    status: "Perlu review manusia",
    tone: "info" as const,
  },
];

function ValidationPage({ go }: { go: (page: Page) => void }) {
  const [facts, setFacts] = useState(initialFacts);
  const [conflictConfirmed, setConflictConfirmed] = useState(false);
  const update = (index: number, value: string) =>
    setFacts(facts.map((fact, i) => (i === index ? { ...fact, value } : fact)));
  return (
    <>
      <PageHeading
        title="Validasi Product Fact Sheet"
        description="Periksa dan koreksi informasi yang disimulasikan telah diekstrak sebelum generasi."
        action={
          <div className="step-pill">
            <span>LANGKAH 2 DARI 5</span>
            <b>Validasi Data</b>
          </div>
        }
      />
      <WorkflowBar active={1} />
      <div className="conflict-alert">
        <Icon name="warning" />
        <div>
          <strong>Konflik identitas produk ditemukan</strong>
          <p>
            Dua kode SKU berbeda ditemukan: <b>AFP-PVC-110-PN10</b> dan <b>AFP-PVC-P110-10</b>.
            Sistem tidak memilih salah satu secara otomatis. Koreksi data dan konfirmasi keputusan
            Anda.
          </p>
        </div>
        <Badge tone="danger">Wajib ditinjau</Badge>
      </div>
      <div className="validation-summary">
        <Card>
          <strong>7</strong>
          <span>Bagian lengkap</span>
        </Card>
        <Card>
          <strong>1</strong>
          <span>Tidak lengkap</span>
        </Card>
        <Card>
          <strong>1</strong>
          <span>Konflik</span>
        </Card>
        <Card>
          <strong>2</strong>
          <span>Perlu review</span>
        </Card>
      </div>
      <div className="validation-layout">
        <div className="fact-list">
          {facts.map((fact, index) => (
            <Card className="fact-card" key={fact.title}>
              <div className="fact-head">
                <div>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h2>{fact.title}</h2>
                </div>
                <Badge tone={fact.tone}>{fact.status}</Badge>
              </div>
              <textarea
                value={fact.value}
                onChange={(event) => update(index, event.target.value)}
                rows={fact.value.includes("\n") ? 4 : 3}
              />
              <div className="fact-source">
                <Icon name={index === 0 ? "warning" : "file"} size={14} />
                <span>
                  {index === 0
                    ? "Konflik ditemukan pada header dan tabel Identitas."
                    : index === 8
                      ? "Referensi sumber dipertahankan untuk fakta teknis."
                      : "Diekstrak dari TEMPLATE-1-lembar-fakta."}
                </span>
                <button>
                  <Icon name="edit" size={13} /> Koreksi
                </button>
              </div>
            </Card>
          ))}
        </div>
        <aside className="validation-side">
          <Card>
            <h2>Aturan validasi</h2>
            <div className="rule-list">
              <p>
                <Icon name="check" />
                Data tidak diketahui ditulis <b>BELUM DIKETAHUI</b>.
              </p>
              <p>
                <Icon name="check" />
                Fakta teknis harus mempertahankan sumber.
              </p>
              <p>
                <Icon name="check" />
                Harga dan stok tidak dimasukkan ke dokumen PK.
              </p>
              <p>
                <Icon name="check" />
                Konten turunan dibedakan dari fakta terverifikasi.
              </p>
            </div>
          </Card>
          <Card className="confirm-card">
            <label>
              <input
                type="checkbox"
                checked={conflictConfirmed}
                onChange={(event) => setConflictConfirmed(event.target.checked)}
              />
              <span>
                <Icon name="check" size={14} />
              </span>
              <div>
                <strong>Saya sudah memeriksa konflik</strong>
                <p>Perubahan dan sumber telah dikonfirmasi secara manual.</p>
              </div>
            </label>
          </Card>
          <div className="prototype-callout">
            <Icon name="info" />
            <div>
              <strong>Simulasi validasi</strong>
              <p>Data contoh ini tidak benar-benar dibaca dari file yang Anda unggah.</p>
            </div>
          </div>
        </aside>
      </div>
      <div className="sticky-actions">
        <Button variant="secondary" onClick={() => go("upload")}>
          Kembali
        </Button>
        <div>
          <Button variant="secondary" icon="save">
            Simpan Draft
          </Button>
          <Button icon="sparkles" disabled={!conflictConfirmed} onClick={() => go("generation")}>
            Generate PK
          </Button>
        </div>
      </div>
    </>
  );
}

function GenerationPage({ go }: { go: (page: Page) => void }) {
  const [complete, setComplete] = useState(false);
  const stages = [
    "Membaca Fact Sheet",
    "Mengekstrak Informasi Produk",
    "Memvalidasi Sumber dan Data Kosong",
    "Memetakan Informasi ke Bagian PK",
    "Menghasilkan Dokumen PK",
    "Menyiapkan Review",
  ];
  return (
    <>
      <PageHeading
        title="Generasi Product Knowledge"
        description="Simulasi pemetaan data ke template PK tetap."
        action={
          <div className="step-pill">
            <span>LANGKAH 3 DARI 5</span>
            <b>Generate PK</b>
          </div>
        }
      />
      <WorkflowBar active={2} />
      <div className="generation-layout">
        <Card className="generation-main">
          <div className={`generation-orb ${complete ? "complete" : ""}`}>
            <Icon name={complete ? "check" : "sparkles"} size={28} />
          </div>
          <Badge tone="info">MODE PROTOTIPE</Badge>
          <h2>{complete ? "Simulasi generasi selesai" : "Dokumen PK sedang disiapkan"}</h2>
          <p>
            Struktur menggunakan template bawaan <b>TEMPLATE-2-PK-37-BAGIAN</b>. Tidak ada AI atau
            layanan eksternal yang dipanggil.
          </p>
          <div className="generation-progress">
            <i className={complete ? "finished" : ""} />
          </div>
          <strong className="progress-label">{complete ? "100%" : "68%"} selesai</strong>
          <div className="stage-list">
            {stages.map((stage, index) => {
              const done = complete || index < 4;
              const active = !complete && index === 4;
              return (
                <div className={done ? "done" : active ? "active" : ""} key={stage}>
                  <span>{done ? <Icon name="check" size={14} /> : index + 1}</span>
                  <div>
                    <strong>{stage}</strong>
                    <small>{done ? "Selesai" : active ? "Dalam simulasi…" : "Menunggu"}</small>
                  </div>
                  {active && <i />}
                </div>
              );
            })}
          </div>
          <div className="generation-actions">
            {!complete ? (
              <Button icon="sparkles" onClick={() => setComplete(true)}>
                Selesaikan Simulasi
              </Button>
            ) : (
              <Button icon="arrow" onClick={() => go("review")}>
                Buka Review 37 Bagian
              </Button>
            )}
          </div>
        </Card>
        <aside className="generation-side">
          <Card>
            <div className="template-lock">
              <Icon name="lock" />
            </div>
            <span>TEMPLATE SISTEM</span>
            <h2>TEMPLATE-2-PK-37-BAGIAN</h2>
            <p>Versi 3.7 · Aktif</p>
            <hr />
            <div>
              <span>Struktur output</span>
              <b>37 bagian tetap</b>
            </div>
            <div>
              <span>Sumber input</span>
              <b>1 Fact Sheet</b>
            </div>
            <div>
              <span>Pengaturan user</span>
              <b>Tidak diperlukan</b>
            </div>
          </Card>
          <div className="review-warning">
            <Icon name="review" />
            <div>
              <strong>Validasi manusia tetap wajib</strong>
              <p>Hasil simulasi harus diperiksa dan disetujui sebelum dapat diunduh.</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

const sampleContents = sections.map((section, index) => {
  if (index === 7)
    return "Harga dan stok: diambil dari sistem ERP saat dibutuhkan. Nilai tidak disimpan di dokumen PK.";
  if (index === 8)
    return "BELUM DIKETAHUI:\n• Sertifikasi kelayakan air minum\n• Suhu operasi maksimum\n• Jumlah batang per bundle";
  if (index === 0)
    return "Fakta terverifikasi: identitas, ukuran, tekanan nominal, material, dan aplikasi.\nTingkat kepercayaan keseluruhan: Sedang–Tinggi.\nCatatan: SKU telah dikonfirmasi manual.";
  if (index === 4)
    return "• Material: uPVC — Sumber: TDS Rev. 3, hlm. 2\n• Diameter luar: 110 mm — Sumber: TDS Rev. 3, hlm. 3\n• Tekanan nominal: 10 bar — Sumber: TDS Rev. 3, hlm. 3\n• Standar: ISO 1452 — Sumber: TDS Rev. 3, hlm. 4";
  return `${section} untuk AquaFlow PVC Pressure Pipe PN10.\n\nKonten ini merupakan saran terstruktur untuk validasi manusia. Periksa seluruh klaim terhadap sumber sebelum persetujuan.`;
});

function ReviewPage({
  go,
  approved,
  setApproved,
}: {
  go: (page: Page) => void;
  approved: boolean;
  setApproved: (value: boolean) => void;
}) {
  const [selected, setSelected] = useState(0);
  const [contents, setContents] = useState(sampleContents);
  const [navOpen, setNavOpen] = useState(true);
  const [confirmed, setConfirmed] = useState(false);
  const [saved, setSaved] = useState(false);
  const statuses = sections.map((_, index) =>
    index === 8 ? "missing" : [3, 12, 20, 27, 33].includes(index) ? "review" : "complete",
  );
  const completion = statuses.filter((status) => status === "complete").length;
  const updateContent = (value: string) =>
    setContents(contents.map((content, index) => (index === selected ? value : content)));
  const approve = () => {
    setApproved(true);
    go("download");
  };
  return (
    <>
      <PageHeading
        title="Review Dokumen PK"
        description="Tinjau seluruh 37 bagian dalam urutan template resmi sebelum persetujuan."
        action={
          <div className="step-pill">
            <span>LANGKAH 4 DARI 5</span>
            <b>Review 37 Bagian</b>
          </div>
        }
      />
      <WorkflowBar active={3} />
      <div className="review-warning">
        <Icon name="warning" />
        <div>
          <strong>Human validation wajib dilakukan</strong>
          <p>
            Konten bertanda “Saran” belum merupakan fakta terverifikasi. Periksa sumber, klaim, dan
            data kosong sebelum menyetujui dokumen.
          </p>
        </div>
      </div>
      <div className="review-meta">
        <div>
          <span className="doc-icon">
            <Icon name="file" />
          </span>
          <div>
            <span>PRODUCT KNOWLEDGE · TEMPLATE V3.7</span>
            <h2>PK AquaFlow PVC Pressure Pipe PN10</h2>
            <p>
              AquaFlow <i /> AFP-PVC-110-PN10 <i /> Versi 1.2
            </p>
          </div>
        </div>
        <div className="meta-badges">
          <Badge tone="warning">Perlu validasi</Badge>
          <Badge tone="neutral">{completion}/37 lengkap</Badge>
        </div>
      </div>
      <div className={`section-review ${navOpen ? "" : "nav-collapsed"}`}>
        <Card className="section-nav">
          <div className="section-nav-head">
            <div>
              <h2>Struktur Dokumen</h2>
              <p>37 bagian · urutan terkunci</p>
            </div>
            <button onClick={() => setNavOpen(false)}>×</button>
          </div>
          <div className="section-filter">
            <Icon name="search" size={15} />
            <span>Cari bagian…</span>
          </div>
          <div className="section-list">
            {sections.map((section, index) => (
              <button
                className={selected === index ? "active" : ""}
                onClick={() => setSelected(index)}
                key={section}
              >
                <span>{index + 1}</span>
                <div>
                  <strong>{section}</strong>
                  <small className={statuses[index]}>
                    {statuses[index] === "complete"
                      ? "Lengkap"
                      : statuses[index] === "missing"
                        ? "Data kosong"
                        : "Perlu validasi"}
                  </small>
                </div>
              </button>
            ))}
          </div>
        </Card>
        {!navOpen && (
          <button className="open-section-nav" onClick={() => setNavOpen(true)}>
            <Icon name="library" /> Bagian
          </button>
        )}
        <Card className="section-editor">
          <div className="editor-section-head">
            <div>
              <span>BAGIAN {selected + 1} DARI 37</span>
              <h2>{sections[selected]}</h2>
            </div>
            <div>
              <Badge
                tone={
                  statuses[selected] === "complete"
                    ? "success"
                    : statuses[selected] === "missing"
                      ? "danger"
                      : "warning"
                }
              >
                {statuses[selected] === "complete"
                  ? "Lengkap"
                  : statuses[selected] === "missing"
                    ? "Informasi hilang"
                    : "Perlu validasi"}
              </Badge>
              <Button variant="secondary" icon="edit">
                Edit
              </Button>
            </div>
          </div>
          {selected === 8 && (
            <div className="inline-warning">
              <Icon name="warning" />
              <div>
                <strong>Informasi belum tersedia</strong>
                <p>
                  Jangan mengisi data dengan asumsi. Pertahankan label BELUM DIKETAHUI sampai sumber
                  resmi tersedia.
                </p>
              </div>
            </div>
          )}
          <div className="content-labels">
            <Badge tone="success">Fakta + sumber</Badge>
            <Badge tone="info">Saran terstruktur</Badge>
          </div>
          <textarea
            value={contents[selected]}
            onChange={(event) => updateContent(event.target.value)}
          />
          <div className="source-strip">
            <Icon name="file" size={15} />
            <div>
              <strong>Referensi bagian</strong>
              <span>
                AquaFlow Technical Data Sheet Rev. 3 · Fact Sheet bagian{" "}
                {Math.min(selected + 1, 10)}
              </span>
            </div>
            <Badge tone="info">Confidence: {selected === 8 ? "Rendah" : "Tinggi"}</Badge>
          </div>
          <div className="section-pager">
            <Button
              variant="secondary"
              disabled={selected === 0}
              onClick={() => setSelected(selected - 1)}
            >
              Bagian sebelumnya
            </Button>
            <span>{selected + 1} / 37</span>
            <Button
              variant="secondary"
              disabled={selected === 36}
              onClick={() => setSelected(selected + 1)}
            >
              Bagian berikutnya
            </Button>
          </div>
        </Card>
        <aside className="review-panel">
          <Card>
            <div className="completion-head">
              <div>
                <h2>Kelengkapan dokumen</h2>
                <p>Status seluruh bagian.</p>
              </div>
              <strong>{completion}/37</strong>
            </div>
            <div className="progress">
              <i className="review-progress" />
            </div>
            <div className="review-counts">
              <span>
                <i className="complete" />
                {completion} lengkap
              </span>
              <span>
                <i className="review" />5 perlu validasi
              </span>
              <span>
                <i className="missing" />1 data kosong
              </span>
            </div>
          </Card>
          <Card>
            <h2>Checklist approval</h2>
            <div className="approval-checks">
              <p>
                <Icon name="check" />
                Urutan 37 bagian terkunci
              </p>
              <p>
                <Icon name="check" />
                Harga & stok merujuk ERP
              </p>
              <p>
                <Icon name="check" />
                Data tidak diketahui ditandai
              </p>
            </div>
            <label className="approval-confirm">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
              />
              <span>
                <Icon name="check" size={13} />
              </span>
              <b>Saya telah memvalidasi isi dokumen secara manual.</b>
            </label>
          </Card>
          <Button variant="secondary" icon="save" onClick={() => setSaved(true)}>
            {saved ? "Perubahan Tersimpan" : "Simpan Perubahan"}
          </Button>
          <Button icon="check" disabled={!confirmed || approved} onClick={approve}>
            {approved ? "Sudah Disetujui" : "Setujui Dokumen PK"}
          </Button>
        </aside>
      </div>
    </>
  );
}

function DownloadPage({ go }: { go: (page: Page) => void }) {
  const [downloaded, setDownloaded] = useState(false);
  return (
    <>
      <PageHeading
        title="Dokumen PK Siap"
        description="Dokumen telah melewati validasi dan persetujuan manusia."
        action={
          <div className="step-pill">
            <span>LANGKAH 5 DARI 5</span>
            <b>Setujui & Unduh</b>
          </div>
        }
      />
      <WorkflowBar active={4} />
      <Card className="download-card">
        <div className="approval-seal">
          <Icon name="check" size={28} />
        </div>
        <Badge tone="success">DISETUJUI</Badge>
        <h2>Product Knowledge berhasil disetujui</h2>
        <p>Metadata dan struktur output telah disiapkan mengikuti template tetap 37 bagian.</p>
        <div className="document-summary">
          <span className="docx-tile">
            <Icon name="file" />
          </span>
          <div>
            <span>NAMA DOKUMEN</span>
            <strong>PK_AquaFlow_PVC_Pressure_Pipe_PN10_v1.2.docx</strong>
            <small>Format output yang dituju: Microsoft Word Document</small>
          </div>
          <Badge tone="success">Approved</Badge>
        </div>
        <div className="download-meta">
          <div>
            <span>Nama produk</span>
            <b>AquaFlow PVC Pressure Pipe PN10</b>
          </div>
          <div>
            <span>Versi</span>
            <b>1.2</b>
          </div>
          <div>
            <span>Status</span>
            <b>Disetujui</b>
          </div>
          <div>
            <span>Disetujui oleh</span>
            <b>Alex Morgan · 18 Jun 2025</b>
          </div>
        </div>
        <div className="download-actions">
          <Button variant="secondary" onClick={() => go("review")}>
            Kembali ke Review
          </Button>
          <Button icon="download" onClick={() => setDownloaded(true)}>
            Unduh PK Document
          </Button>
        </div>
        {downloaded && (
          <div className="prototype-callout">
            <Icon name="info" />
            <div>
              <strong>Simulasi unduhan DOCX</strong>
              <p>
                Pada prototipe ini file belum benar-benar dibuat atau diunduh. Aksi ini menunjukkan
                intended final state.
              </p>
            </div>
          </div>
        )}
      </Card>
      <div className="next-step download-next">
        <div>
          <span>TERSIMPAN DI PK LIBRARY</span>
          <h3>Dokumen tersedia untuk dilihat dan dilacak</h3>
          <p>Status approval dan versinya tercatat pada riwayat prototipe.</p>
        </div>
        <Button variant="secondary" icon="library" onClick={() => go("library")}>
          Buka PK Library
        </Button>
      </div>
    </>
  );
}

function DocumentTable({
  rows,
  go,
  compact = false,
}: {
  rows: typeof documents;
  go: (page: Page) => void;
  compact?: boolean;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Produk</th>
            {!compact && <th>Tanggal Upload</th>}
            <th>Status Proses</th>
            <th>Validasi</th>
            {!compact && <th>Versi</th>}
            <th className="align-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <div className="product-cell">
                  <span>
                    <Icon name="file" size={17} />
                  </span>
                  <div>
                    <strong>{row.product}</strong>
                    <small>{row.name}</small>
                  </div>
                </div>
              </td>
              {!compact && <td>{row.uploaded}</td>}
              <td>
                <Badge
                  tone={
                    row.status === "Disetujui"
                      ? "success"
                      : row.status === "Validasi Data"
                        ? "danger"
                        : "warning"
                  }
                >
                  {row.status}
                </Badge>
                {row.progress < 100 && (
                  <div className="row-progress">
                    <i className={`width-${row.progress}`} />
                  </div>
                )}
              </td>
              <td>{row.validation}</td>
              {!compact && <td>{row.version}</td>}
              <td className="align-right">
                <button
                  className="row-action"
                  onClick={() =>
                    go(
                      row.status === "Disetujui"
                        ? "download"
                        : row.status === "Validasi Data"
                          ? "validation"
                          : "review",
                    )
                  }
                >
                  {row.status === "Disetujui" ? "Lihat" : "Lanjutkan"}{" "}
                  <Icon name="chevron" size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LibraryPage({ go }: { go: (page: Page) => void }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Semua status");
  const rows = useMemo(
    () =>
      documents.filter(
        (row) =>
          row.product.toLowerCase().includes(search.toLowerCase()) &&
          (status === "Semua status" || row.status === status),
      ),
    [search, status],
  );
  return (
    <>
      <PageHeading
        title="PK Library"
        description="Temukan dokumen PK yang telah dibuat, divalidasi, dan disetujui."
        action={
          <Button icon="plus" onClick={() => go("upload")}>
            Buat PK Baru
          </Button>
        }
      />
      <Card className="library-card">
        <div className="filters">
          <label className="search">
            <Icon name="search" />
            <input
              placeholder="Cari nama produk…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <div className="select-wrap">
            <Icon name="filter" size={16} />
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option>Semua status</option>
              <option>Disetujui</option>
              <option>Menunggu Approval</option>
              <option>Validasi Data</option>
              <option>Draft Review</option>
            </select>
          </div>
          <div className="select-wrap">
            <Icon name="calendar" size={15} />
            <select>
              <option>Semua tanggal</option>
              <option>7 hari terakhir</option>
              <option>30 hari terakhir</option>
            </select>
          </div>
        </div>
        <div className="results-bar">
          <span>
            <b>{rows.length}</b> dokumen product knowledge
          </span>
          <span>Diurutkan: Terbaru</span>
        </div>
        <DocumentTable rows={rows} go={go} />
      </Card>
    </>
  );
}

function HistoryPage({ go }: { go: (page: Page) => void }) {
  return (
    <>
      <PageHeading
        title="Riwayat Generasi"
        description="Pantau upload, progres generasi, validasi, dan approval setiap dokumen."
      />
      <div className="history-stats">
        <Card>
          <span>
            <Icon name="upload" />
          </span>
          <div>
            <b>24</b>
            <small>Upload bulan ini</small>
          </div>
        </Card>
        <Card>
          <span>
            <Icon name="clock" />
          </span>
          <div>
            <b>3</b>
            <small>Proses belum selesai</small>
          </div>
        </Card>
        <Card>
          <span>
            <Icon name="review" />
          </span>
          <div>
            <b>5</b>
            <small>Menunggu approval</small>
          </div>
        </Card>
      </div>
      <Card className="library-card">
        <div className="filters">
          <label className="search">
            <Icon name="search" />
            <input placeholder="Cari nama produk…" />
          </label>
          <div className="select-wrap">
            <Icon name="filter" size={16} />
            <select>
              <option>Semua status</option>
              <option>Selesai</option>
              <option>Dalam proses</option>
            </select>
          </div>
          <div className="select-wrap">
            <Icon name="calendar" size={15} />
            <select>
              <option>30 hari terakhir</option>
              <option>7 hari terakhir</option>
            </select>
          </div>
        </div>
        <DocumentTable rows={documents} go={go} />
      </Card>
    </>
  );
}

function TemplatesPage() {
  const [replaced, setReplaced] = useState(false);
  return (
    <>
      <PageHeading
        title="Template Management"
        description="Kelola template PK sistem yang digunakan oleh seluruh pengguna."
        action={
          <Badge tone="danger">
            <Icon name="lock" size={12} /> ADMIN ONLY
          </Badge>
        }
      />
      <div className="admin-notice">
        <Icon name="lock" />
        <div>
          <strong>Akses khusus administrator</strong>
          <p>
            Pengguna reguler tidak dapat membuka halaman ini, mengganti template, atau mengubah nama
            dan urutan 37 bagian.
          </p>
        </div>
      </div>
      <Card className="template-management">
        <div className="template-main-info">
          <span>
            <Icon name="file" size={24} />
          </span>
          <div>
            <small>TEMPLATE PK AKTIF</small>
            <h2>TEMPLATE-2-PK-37-BAGIAN</h2>
            <p>Struktur standar Enterprise Product Knowledge untuk semua generasi PK.</p>
          </div>
          <Badge tone="success">Aktif</Badge>
        </div>
        <div className="template-metadata">
          <div>
            <span>Versi template</span>
            <b>3.7</b>
          </div>
          <div>
            <span>Jumlah bagian</span>
            <b>37 (terkunci)</b>
          </div>
          <div>
            <span>Terakhir diperbarui</span>
            <b>{replaced ? "Baru saja" : "12 Juni 2025"}</b>
          </div>
          <div>
            <span>Diperbarui oleh</span>
            <b>System Administrator</b>
          </div>
        </div>
        <div className="template-actions">
          <div>
            <strong>Ganti file template</strong>
            <p>
              Tindakan ini akan memengaruhi generasi PK berikutnya. Struktur 37 bagian wajib
              dipertahankan.
            </p>
          </div>
          <Button variant="secondary" icon="upload" onClick={() => setReplaced(true)}>
            {replaced ? "Template Diganti (Simulasi)" : "Upload / Replace Template"}
          </Button>
        </div>
      </Card>
      <Card className="locked-sections">
        <div className="card-header">
          <div>
            <h2>Struktur 37 bagian</h2>
            <p>Nama dan urutan bagian bersifat read-only untuk menjaga konsistensi output.</p>
          </div>
          <Icon name="lock" />
        </div>
        <div>
          {sections.map((section, index) => (
            <span key={section}>
              <b>{index + 1}</b>
              {section}
            </span>
          ))}
        </div>
      </Card>
    </>
  );
}

function SettingsPage() {
  return (
    <>
      <PageHeading
        title="Pengaturan"
        description="Kelola preferensi workspace dan notifikasi prototipe."
      />
      <div className="settings-grid">
        <Card>
          <div className="settings-title">
            <span>
              <Icon name="user" />
            </span>
            <div>
              <h2>Profil pengguna</h2>
              <p>Informasi pengguna dan peran akses.</p>
            </div>
          </div>
          <div className="profile-fields">
            <label>
              Nama tampilan
              <input defaultValue="Alex Morgan" />
            </label>
            <label>
              Email kerja
              <input defaultValue="alex.morgan@company.com" />
            </label>
            <label>
              Peran
              <input defaultValue="Administrator" disabled />
            </label>
          </div>
          <div className="form-actions">
            <Button>Simpan Preferensi</Button>
          </div>
        </Card>
        <Card>
          <div className="settings-title">
            <span>
              <Icon name="bell" />
            </span>
            <div>
              <h2>Notifikasi</h2>
              <p>Pilih pembaruan yang ingin diterima.</p>
            </div>
          </div>
          {[
            "PK ditugaskan untuk direview",
            "Status dokumen berubah",
            "Ringkasan aktivitas mingguan",
          ].map((item, index) => (
            <label className="toggle-row" key={item}>
              <div>
                <strong>{item}</strong>
                <p>Terima notifikasi di dalam aplikasi.</p>
              </div>
              <input type="checkbox" defaultChecked={index < 2} />
              <span />
            </label>
          ))}
        </Card>
        <Card className="integration-card">
          <div className="settings-title">
            <span>
              <Icon name="settings" />
            </span>
            <div>
              <h2>Kapabilitas mendatang</h2>
              <p>Integrasi belum tersedia pada prototipe ini.</p>
            </div>
          </div>
          <div className="future-grid">
            {["AI Generation", "Google Drive", "ERP untuk Harga & Stok", "DOCX Export"].map(
              (item) => (
                <div key={item}>
                  <Icon name="lock" />
                  <strong>{item}</strong>
                  <Badge tone="neutral">Future</Badge>
                </div>
              ),
            )}
          </div>
        </Card>
      </div>
    </>
  );
}

const navItems: { page: Page; label: string; icon: IconName; admin?: boolean }[] = [
  { page: "dashboard", label: "Dashboard", icon: "grid" },
  { page: "upload", label: "Buat PK Baru", icon: "plus" },
  { page: "library", label: "PK Library", icon: "library" },
  { page: "history", label: "Riwayat Generasi", icon: "clock" },
  { page: "review", label: "PK Review", icon: "review" },
  { page: "templates", label: "Template Management", icon: "lock", admin: true },
];

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [file, setFile] = useState<{ name: string; size: string } | null>({
    name: "TEMPLATE-1-lembar-fakta_AquaFlow-PN10.docx",
    size: "284.6 KB",
  });
  const [approved, setApproved] = useState(false);
  const go = (next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const inCreateFlow = ["upload", "validation", "generation", "review", "download"].includes(page);
  const title =
    navItems.find((item) => item.page === page)?.label ||
    (page === "validation"
      ? "Validasi Data"
      : page === "generation"
        ? "Generate PK"
        : page === "download"
          ? "Download PK"
          : "PK Studio");
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => go("dashboard")}>
          <span>
            <Icon name="sparkles" size={21} />
          </span>
          <div>
            <strong>PK Studio</strong>
            <small>Document Generator</small>
          </div>
        </button>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          {navItems.map((item) => (
            <button
              key={item.page}
              className={
                page === item.page || (item.page === "upload" && inCreateFlow && page !== "review")
                  ? "active"
                  : ""
              }
              onClick={() => go(item.page)}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.admin && <em>Admin</em>}
              {item.page === "review" && <b>5</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className={page === "settings" ? "active" : ""} onClick={() => go("settings")}>
            <Icon name="settings" />
            <span>Pengaturan</span>
          </button>
          <div className="help-card">
            <span>
              <Icon name="info" size={17} />
            </span>
            <strong>Perlu bantuan?</strong>
            <p>Pelajari cara menyiapkan Fact Sheet berkualitas.</p>
            <button>
              Lihat panduan <Icon name="arrow" size={13} />
            </button>
          </div>
          <div className="sidebar-user">
            <span>AM</span>
            <div>
              <strong>Alex Morgan</strong>
              <small>Administrator</small>
            </div>
            <Icon name="more" size={18} />
          </div>
        </div>
      </aside>
      <div className="app-body">
        <header>
          <div className="breadcrumb">
            <span>PK Studio</span>
            <Icon name="chevron" size={13} />
            <strong>{title}</strong>
          </div>
          <div className="header-actions">
            <button className="header-search">
              <Icon name="search" size={17} />
              <span>Cari</span>
              <kbd>⌘ K</kbd>
            </button>
            <button className="notification">
              <Icon name="bell" />
              <i />
            </button>
            <span className="header-divider" />
            <div className="header-avatar">AM</div>
          </div>
        </header>
        <main>
          {page === "dashboard" && <Dashboard go={go} />}
          {page === "upload" && <UploadPage go={go} file={file} setFile={setFile} />}
          {page === "validation" && <ValidationPage go={go} />}
          {page === "generation" && <GenerationPage go={go} />}
          {page === "review" && (
            <ReviewPage go={go} approved={approved} setApproved={setApproved} />
          )}
          {page === "download" && <DownloadPage go={go} />}
          {page === "library" && <LibraryPage go={go} />}
          {page === "history" && <HistoryPage go={go} />}
          {page === "templates" && <TemplatesPage />}
          {page === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
