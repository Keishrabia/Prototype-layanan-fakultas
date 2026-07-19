import { useState } from "react";
import {
  GraduationCap,
  FileText,
  Users,
  CreditCard,
  BookOpen,
  Award,
  ClipboardList,
  BarChart2,
  Bell,
  Search,
  Menu,
  X,
  ChevronRight,
  LogIn,
  Home,
  Layers,
  Phone,
  Info,
  ArrowRight,
  CheckCircle,
  Clock,
  Calendar,
  Download,
  ExternalLink,
  AlertCircle,
  User,
  Lock,
  Eye,
  EyeOff,
  Building2,
  Newspaper,
  HelpCircle,
  Mail,
  MapPin,
} from "lucide-react";

type Page = "beranda" | "layanan" | "pengumuman" | "tentang" | "kontak" | "dashboard";

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda", icon: Home },
  { id: "layanan", label: "Layanan", icon: Layers },
  { id: "pengumuman", label: "Pengumuman", icon: Newspaper },
  { id: "tentang", label: "Tentang", icon: Info },
  { id: "kontak", label: "Kontak", icon: Phone },
] as const;

const SERVICES = [
  {
    category: "Akademik",
    color: "bg-blue-50 border-blue-200 text-blue-800",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-700",
    icon: GraduationCap,
    items: [
      { name: "Pengajuan Transkip Nilai", desc: "Cetak dan legalisasi transkip akademik mahasiswa", badge: "Populer" },
      { name: "Pendaftaran Seminar Proposal", desc: "Registrasi jadwal seminar proposal skripsi/tesis" },
      { name: "Pengajuan Sidang Akhir", desc: "Pendaftaran sidang tugas akhir dan komprehensif" },
      { name: "Perubahan Rencana Studi", desc: "Tambah, ubah, atau batalkan mata kuliah aktif" },
    ],
  },
  {
    category: "Kemahasiswaan",
    color: "bg-emerald-50 border-emerald-200 text-emerald-800",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-700",
    icon: Users,
    items: [
      { name: "Permohonan Beasiswa", desc: "Ajukan beasiswa internal dan eksternal fakultas", badge: "Baru" },
      { name: "Surat Keterangan Mahasiswa", desc: "Cetak surat aktif kuliah untuk berbagai keperluan" },
      { name: "Izin Kegiatan Mahasiswa", desc: "Pengajuan izin kegiatan organisasi kemahasiswaan" },
      { name: "Konseling Akademik", desc: "Jadwalkan sesi konseling dengan dosen pembimbing" },
    ],
  },
  {
    category: "Administrasi",
    color: "bg-violet-50 border-violet-200 text-violet-800",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-700",
    icon: FileText,
    items: [
      { name: "Pengajuan Surat Rekomendasi", desc: "Permohonan surat rekomendasi dari dekan/kaprodi" },
      { name: "Legalisasi Dokumen", desc: "Legalisasi ijazah, transkrip, dan dokumen resmi lain" },
      { name: "Permohonan Cuti Akademik", desc: "Pengajuan dan perpanjangan cuti kuliah" },
      { name: "Pendaftaran Wisuda", desc: "Registrasi peserta wisuda dan pengambilan toga" },
    ],
  },
  {
    category: "Keuangan",
    color: "bg-amber-50 border-amber-200 text-amber-800",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-700",
    icon: CreditCard,
    items: [
      { name: "Pembayaran UKT/SPP", desc: "Informasi dan konfirmasi pembayaran biaya kuliah" },
      { name: "Pengajuan Cicilan UKT", desc: "Permohonan keringanan dan cicilan biaya pendidikan" },
      { name: "Klaim Beasiswa Operasional", desc: "Pencairan dana beasiswa yang telah disetujui" },
      { name: "Laporan Keuangan Kegiatan", desc: "Pelaporan dan pertanggungjawaban keuangan acara" },
    ],
  },
];

const ANNOUNCEMENTS = [
  {
    id: 1,
    type: "Penting",
    typeColor: "bg-red-100 text-red-700",
    title: "Batas Akhir Pengisian KRS Semester Ganjil 2025/2026",
    date: "15 Juli 2026",
    excerpt: "Mahasiswa diwajibkan mengisi Kartu Rencana Studi (KRS) paling lambat tanggal 20 Juli 2026 melalui portal akademik.",
  },
  {
    id: 2,
    type: "Akademik",
    typeColor: "bg-blue-100 text-blue-700",
    title: "Jadwal Seminar Proposal Batch III Tahun 2026",
    date: "12 Juli 2026",
    excerpt: "Program Studi Teknik Informatika membuka pendaftaran seminar proposal gelombang III untuk periode Juli–Agustus 2026.",
  },
  {
    id: 3,
    type: "Beasiswa",
    typeColor: "bg-emerald-100 text-emerald-700",
    title: "Pembukaan Beasiswa Prestasi Akademik Semester Genap 2026",
    date: "10 Juli 2026",
    excerpt: "Fakultas membuka pendaftaran beasiswa bagi mahasiswa dengan IPK ≥ 3.50 dan tidak sedang menerima beasiswa lain.",
  },
  {
    id: 4,
    type: "Informasi",
    typeColor: "bg-gray-100 text-gray-700",
    title: "Perubahan Jam Operasional Tata Usaha Fakultas",
    date: "8 Juli 2026",
    excerpt: "Tata Usaha Fakultas X beroperasi pukul 08.00–15.00 WIB mulai 15 Juli 2026 selama periode pra-UAS.",
  },
];

const STATS = [
  { label: "Mahasiswa Aktif", value: "4.218", icon: Users },
  { label: "Dosen Tetap", value: "127", icon: GraduationCap },
  { label: "Program Studi", value: "8", icon: BookOpen },
  { label: "Layanan Tersedia", value: "32", icon: Layers },
];

const PENGAJUAN_AKTIF = [
  { id: "PKJ-2026-0812", layanan: "Transkrip Nilai", tgl: "14 Jul 2026", status: "Diproses", statusColor: "text-amber-600 bg-amber-50" },
  { id: "PKJ-2026-0798", layanan: "Surat Keterangan Mahasiswa", tgl: "10 Jul 2026", status: "Selesai", statusColor: "text-emerald-600 bg-emerald-50" },
  { id: "PKJ-2026-0745", layanan: "Pendaftaran Seminar Proposal", tgl: "2 Jul 2026", status: "Menunggu", statusColor: "text-blue-600 bg-blue-50" },
];

export default function App() {
  const [page, setPage] = useState<Page>("beranda");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({ nim: "", password: "" });
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoggedIn(true);
    setShowLogin(false);
    setPage("dashboard");
  };

  const allServiceItems = SERVICES.flatMap((s) =>
    s.items.map((item) => ({ ...item, category: s.category }))
  );
  const filtered = searchQuery
    ? allServiceItems.filter(
        (i) =>
          i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.desc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-background font-sans" style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>
      {/* ── Header ── */}
      <header className="bg-primary shadow-md sticky top-0 z-50">
        {/* Top bar */}
        <div className="bg-[#0f2550] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between text-xs text-white/60">
            <span>Fakultas X — Universitas Nusantara</span>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white transition-colors">Portal Mahasiswa</a>
              <a href="#" className="hover:text-white transition-colors">SIAKAD</a>
              <a href="#" className="hover:text-white transition-colors">Email Kampus</a>
            </div>
          </div>
        </div>
        {/* Main nav */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button onClick={() => setPage("beranda")} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-sm leading-tight">FAKULTAS X</div>
                <div className="text-white/60 text-xs leading-tight">Universitas Nusantara</div>
              </div>
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPage(item.id as Page)}
                  className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                    page === item.id
                      ? "bg-white/20 text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              {loggedIn && (
                <button
                  onClick={() => setPage("dashboard")}
                  className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                    page === "dashboard" ? "bg-white/20 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Dashboard
                </button>
              )}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {loggedIn ? (
                <div className="flex items-center gap-2">
                  <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors text-white/75 hover:text-white">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>
                  <button
                    onClick={() => { setLoggedIn(false); setPage("beranda"); }}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm px-3 py-1.5 rounded transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-white">A</div>
                    <span className="hidden md:inline">Ahmad R.</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLogin(true)}
                  className="flex items-center gap-2 bg-accent hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Masuk
                </button>
              )}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 text-white/75 hover:text-white"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 bg-primary px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => { setPage(item.id as Page); setMenuOpen(false); }}
                className="flex items-center gap-2 text-white/80 hover:text-white px-3 py-2 rounded hover:bg-white/10 text-sm text-left"
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ── Pages ── */}
      <main>
        {page === "beranda" && <BerandaPage setPage={setPage} setShowLogin={setShowLogin} loggedIn={loggedIn} searchQuery={searchQuery} setSearchQuery={setSearchQuery} filtered={filtered} />}
        {page === "layanan" && <LayananPage />}
        {page === "pengumuman" && <PengumumanPage />}
        {page === "tentang" && <TentangPage />}
        {page === "kontak" && <KontakPage />}
        {page === "dashboard" && <DashboardPage setPage={setPage} />}
      </main>

      {/* ── Footer ── */}
      <footer className="bg-[#0f2550] text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-5 h-5 text-accent" />
              <span className="font-bold">Fakultas X</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Sistem Layanan Terintegrasi Fakultas X menyediakan akses terpusat untuk seluruh kebutuhan akademik dan administratif civitas akademika.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-white/70">Layanan Cepat</h4>
            <ul className="text-white/50 text-sm space-y-2">
              {["Transkrip Nilai", "Surat Keterangan", "Jadwal Kuliah", "Kalender Akademik"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-white/70">Kontak</h4>
            <ul className="text-white/50 text-sm space-y-2">
              <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 flex-shrink-0" /> Jl. Kampus Raya No. 1, Kota Nusantara</li>
              <li className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 flex-shrink-0" /> (021) 123-4567</li>
              <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 flex-shrink-0" /> layanan@fakultasx.ac.id</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 text-center py-4 text-white/30 text-xs">
          © 2026 Fakultas X — Universitas Nusantara. Hak Cipta Dilindungi.
        </div>
      </footer>

      {/* ── Login Modal ── */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-8 relative">
            <button onClick={() => setShowLogin(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
            <div className="flex flex-col items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-3">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-primary">Portal Masuk</h2>
              <p className="text-muted-foreground text-sm mt-1">Sistem Layanan Fakultas X</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">NIM / NIP</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Masukkan NIM atau NIP"
                    value={loginForm.nim}
                    onChange={(e) => setLoginForm({ ...loginForm, nim: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">Kata Sandi</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan kata sandi"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="w-full pl-10 pr-10 py-2.5 border border-border rounded-lg text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-muted-foreground">Ingat saya</span>
                </label>
                <a href="#" className="text-primary hover:underline font-medium">Lupa sandi?</a>
              </div>
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2.5 rounded-lg transition-colors"
              >
                Masuk ke Sistem
              </button>
              <p className="text-center text-xs text-muted-foreground">
                Akun SSO Universitas Nusantara berlaku di sini.{" "}
                <a href="#" className="text-primary hover:underline">Bantuan</a>
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────── BERANDA ─────────────────────── */
function BerandaPage({
  setPage, setShowLogin, loggedIn, searchQuery, setSearchQuery, filtered,
}: {
  setPage: (p: Page) => void;
  setShowLogin: (v: boolean) => void;
  loggedIn: boolean;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  filtered: { name: string; desc: string; category: string; badge?: string }[];
}) {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-primary overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1562774053-701939374585?w=1400&h=600&fit=crop&auto=format")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/70" />
        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground border border-accent/30 rounded-full px-4 py-1 text-xs font-semibold mb-5" style={{ color: "#f5c842" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" style={{ backgroundColor: "#c8941a" }}></span>
              Sistem Layanan Terintegrasi — Versi 2.0
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
              Satu Portal,<br />
              <span style={{ color: "#f5c842" }}>Semua Layanan</span><br />
              Fakultas X
            </h1>
            <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
              Akses layanan akademik, kemahasiswaan, administrasi, dan keuangan dari satu tempat yang terintegrasi dan mudah digunakan.
            </p>

            {/* Search */}
            <div className="relative max-w-lg">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Cari layanan, pengumuman, atau panduan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-foreground text-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
              {searchQuery && filtered.length > 0 && (
                <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-2xl border border-border z-10 overflow-hidden">
                  {filtered.slice(0, 5).map((item) => (
                    <button
                      key={item.name}
                      onClick={() => { setPage("layanan"); setSearchQuery(""); }}
                      className="flex items-start gap-3 w-full px-4 py-3 hover:bg-secondary text-left border-b border-border last:border-0"
                    >
                      <Layers className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-foreground">{item.name}</div>
                        <div className="text-xs text-muted-foreground">{item.category} · {item.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {!loggedIn && (
              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={() => setShowLogin(true)}
                  className="bg-accent hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
                >
                  <LogIn className="w-4 h-4" /> Masuk Sekarang
                </button>
                <button
                  onClick={() => setPage("layanan")}
                  className="text-white/80 hover:text-white font-medium flex items-center gap-1 text-sm"
                >
                  Lihat Semua Layanan <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex items-center gap-3 p-4 rounded-lg">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <s.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-xl font-extrabold text-primary">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Service Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1">Layanan Kami</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Kategori Layanan</h2>
          </div>
          <button onClick={() => setPage("layanan")} className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            Semua Layanan <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((cat) => (
            <div key={cat.category} className={`border rounded-xl p-6 ${cat.color} hover:shadow-md transition-shadow`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-lg ${cat.iconBg} flex items-center justify-center`}>
                  <cat.icon className={`w-5 h-5 ${cat.iconColor}`} />
                </div>
                <h3 className="font-bold text-base">{cat.category}</h3>
              </div>
              <ul className="space-y-2">
                {cat.items.slice(0, 3).map((item) => (
                  <li key={item.name} className="flex items-center gap-2 text-sm">
                    <ChevronRight className="w-3.5 h-3.5 flex-shrink-0 opacity-60" />
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="ml-auto text-xs bg-white/70 border border-current/20 px-2 py-0.5 rounded-full font-semibold">{item.badge}</span>
                    )}
                  </li>
                ))}
              </ul>
              <button onClick={() => setPage("layanan")} className="mt-4 text-xs font-semibold flex items-center gap-1 opacity-70 hover:opacity-100">
                Lihat semua <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Announcements */}
      <section className="bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#c8941a" }}>Terkini</p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Pengumuman</h2>
            </div>
            <button onClick={() => setPage("pengumuman")} className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              Semua <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ANNOUNCEMENTS.slice(0, 4).map((ann) => (
              <div key={ann.id} className="border border-border rounded-xl p-5 hover:shadow-sm transition-shadow group cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className={`inline-flex text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${ann.typeColor}`}>{ann.type}</div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors leading-snug mb-1">
                      {ann.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{ann.excerpt}</p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" /> {ann.date}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!loggedIn && (
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="bg-primary rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-extrabold text-white mb-2">Mulai Gunakan Layanan Kami</h2>
              <p className="text-white/65 text-sm">Masuk dengan akun SSO Universitas Nusantara untuk mengakses seluruh layanan terintegrasi.</p>
            </div>
            <button
              onClick={() => setShowLogin(true)}
              className="flex-shrink-0 bg-accent hover:bg-amber-600 text-white font-bold px-7 py-3 rounded-lg transition-colors flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" /> Masuk Sekarang
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

/* ─────────────────────── LAYANAN ─────────────────────── */
function LayananPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const categories = ["Semua", ...SERVICES.map((s) => s.category)];

  const displayed = SERVICES.filter(
    (s) => activeCategory === "Semua" || s.category === activeCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#c8941a" }}>Katalog</p>
        <h1 className="text-3xl font-extrabold text-foreground mb-2">Semua Layanan</h1>
        <p className="text-muted-foreground text-sm">Pilih layanan yang Anda butuhkan. Login diperlukan untuk mengajukan permohonan.</p>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              activeCategory === cat
                ? "bg-primary text-white border-primary"
                : "bg-white text-muted-foreground border-border hover:border-primary/40 hover:text-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {displayed.map((cat) => (
        <div key={cat.category} className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className={`w-7 h-7 rounded-lg ${cat.iconBg} flex items-center justify-center`}>
              <cat.icon className={`w-4 h-4 ${cat.iconColor}`} />
            </div>
            <h2 className="font-bold text-lg text-foreground">{cat.category}</h2>
            <div className="h-px bg-border flex-1 ml-2" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cat.items.map((item) => (
              <div
                key={item.name}
                className="bg-white border border-border rounded-xl p-5 flex items-start gap-4 hover:shadow-md hover:border-primary/20 transition-all group cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-lg ${cat.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <FileText className={`w-4 h-4 ${cat.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{item.name}</h3>
                    {item.badge && (
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">{item.badge}</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  <button className="mt-3 text-xs text-primary font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Ajukan Permohonan <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────── PENGUMUMAN ─────────────────────── */
function PengumumanPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#c8941a" }}>Informasi Terbaru</p>
        <h1 className="text-3xl font-extrabold text-foreground">Pengumuman</h1>
      </div>
      <div className="space-y-4">
        {ANNOUNCEMENTS.map((ann) => (
          <div key={ann.id} className="bg-white border border-border rounded-xl p-6 hover:shadow-sm transition-shadow group cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${ann.typeColor}`}>{ann.type}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {ann.date}
                  </span>
                </div>
                <h3 className="font-bold text-foreground group-hover:text-primary transition-colors mb-2 leading-snug">
                  {ann.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{ann.excerpt}</p>
                <button className="mt-3 text-xs text-primary font-semibold flex items-center gap-1">
                  Baca Selengkapnya <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────── TENTANG ─────────────────────── */
function TentangPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-10">
        <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#c8941a" }}>Profil</p>
        <h1 className="text-3xl font-extrabold text-foreground mb-4">Tentang Sistem</h1>
        <p className="text-muted-foreground leading-relaxed max-w-3xl">
          Sistem Layanan Terintegrasi Fakultas X adalah platform digital yang dirancang untuk menyederhanakan dan mempercepat proses administrasi dan pelayanan akademik bagi seluruh civitas akademika Fakultas X, Universitas Nusantara.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { icon: CheckCircle, title: "Terintegrasi", desc: "Semua layanan terhubung dalam satu sistem terpusat yang mudah diakses.", color: "text-emerald-600 bg-emerald-50" },
          { icon: Clock, title: "Efisien", desc: "Kurangi waktu antre dan proses manual. Ajukan layanan kapan saja dan di mana saja.", color: "text-blue-600 bg-blue-50" },
          { icon: Award, title: "Transparan", desc: "Pantau status permohonan secara real-time dengan notifikasi otomatis.", color: "text-amber-600 bg-amber-50" },
        ].map((feat) => (
          <div key={feat.title} className="bg-white border border-border rounded-xl p-6">
            <div className={`w-10 h-10 rounded-lg ${feat.color.split(" ")[1]} flex items-center justify-center mb-4`}>
              <feat.icon className={`w-5 h-5 ${feat.color.split(" ")[0]}`} />
            </div>
            <h3 className="font-bold text-foreground mb-2">{feat.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-border rounded-xl p-6">
        <h2 className="font-bold text-lg text-foreground mb-4">Visi &amp; Misi</h2>
        <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
          <p><strong className="text-foreground">Visi:</strong> Menjadi sistem layanan digital terdepan yang mendukung tata kelola akademik yang transparan, efisien, dan berorientasi pada kepuasan civitas akademika.</p>
          <p><strong className="text-foreground">Misi:</strong> Menyediakan akses layanan yang mudah, cepat, dan dapat diandalkan; mengintegrasikan seluruh proses administrasi dan akademik dalam satu ekosistem digital; serta mendukung pengambilan keputusan berbasis data yang akurat.</p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────── KONTAK ─────────────────────── */
function KontakPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "#c8941a" }}>Hubungi Kami</p>
        <h1 className="text-3xl font-extrabold text-foreground">Kontak &amp; Bantuan</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          {[
            { icon: Building2, title: "Tata Usaha Fakultas", detail: "Gedung A, Lantai 1 — Jam operasional: Senin–Jumat, 08.00–15.00 WIB" },
            { icon: Phone, title: "Telepon", detail: "(021) 123-4567 ext. 101" },
            { icon: Mail, title: "Email", detail: "layanan@fakultasx.ac.id" },
            { icon: MapPin, title: "Alamat", detail: "Jl. Kampus Raya No. 1, Kota Nusantara 12345" },
          ].map((c) => (
            <div key={c.title} className="bg-white border border-border rounded-xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <c.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-sm text-foreground mb-1">{c.title}</div>
                <div className="text-xs text-muted-foreground leading-relaxed">{c.detail}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="font-bold text-foreground mb-5 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-primary" /> Kirim Pesan
          </h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">Nama Lengkap</label>
              <input type="text" placeholder="Nama Anda" className="w-full px-3 py-2.5 border border-border rounded-lg text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">Email</label>
              <input type="email" placeholder="email@example.com" className="w-full px-3 py-2.5 border border-border rounded-lg text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">Pesan</label>
              <textarea rows={4} placeholder="Tuliskan pertanyaan atau kendala Anda..." className="w-full px-3 py-2.5 border border-border rounded-lg text-sm bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
            </div>
            <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2.5 rounded-lg transition-colors">
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────── DASHBOARD ─────────────────────── */
function DashboardPage({ setPage }: { setPage: (p: Page) => void }) {
  const [activeTab, setActiveTab] = useState<"riwayat" | "ajukan" | "profil">("riwayat");

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Welcome */}
      <div className="bg-primary rounded-2xl p-6 md:p-8 mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-white/60 text-sm mb-1">Selamat datang kembali,</p>
          <h1 className="text-2xl font-extrabold text-white">Ahmad Ridwan</h1>
          <p className="text-white/50 text-sm mt-1">NIM: 20210101001 · Teknik Informatika · Semester 7</p>
        </div>
        <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-white text-2xl font-extrabold flex-shrink-0">
          A
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Pengajuan Aktif", value: "2", icon: ClipboardList, color: "text-blue-600 bg-blue-50" },
          { label: "Selesai Diproses", value: "8", icon: CheckCircle, color: "text-emerald-600 bg-emerald-50" },
          { label: "Menunggu Verifikasi", value: "1", icon: Clock, color: "text-amber-600 bg-amber-50" },
          { label: "IPK Saat Ini", value: "3.72", icon: BarChart2, color: "text-violet-600 bg-violet-50" },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-border rounded-xl p-5">
            <div className={`w-9 h-9 rounded-lg ${s.color.split(" ")[1]} flex items-center justify-center mb-3`}>
              <s.icon className={`w-4 h-4 ${s.color.split(" ")[0]}`} />
            </div>
            <div className="text-2xl font-extrabold text-foreground">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white border border-border rounded-xl overflow-hidden">
        <div className="flex border-b border-border">
          {(["riwayat", "ajukan", "profil"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-semibold capitalize flex-1 md:flex-none transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "riwayat" ? "Riwayat Pengajuan" : tab === "ajukan" ? "Ajukan Layanan" : "Profil Saya"}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === "riwayat" && (
            <div>
              <h2 className="font-bold text-foreground mb-4">Pengajuan Aktif</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm" style={{ fontFamily: "'DM Mono', monospace" }}>
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left text-xs text-muted-foreground pb-3 font-medium">No. Pengajuan</th>
                      <th className="text-left text-xs text-muted-foreground pb-3 font-medium">Layanan</th>
                      <th className="text-left text-xs text-muted-foreground pb-3 font-medium">Tgl. Ajuan</th>
                      <th className="text-left text-xs text-muted-foreground pb-3 font-medium">Status</th>
                      <th className="text-left text-xs text-muted-foreground pb-3 font-medium">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PENGAJUAN_AKTIF.map((row) => (
                      <tr key={row.id} className="border-b border-border last:border-0 hover:bg-secondary/30">
                        <td className="py-3 font-medium text-primary text-xs">{row.id}</td>
                        <td className="py-3 font-sans font-medium text-foreground text-sm">{row.layanan}</td>
                        <td className="py-3 text-muted-foreground text-xs">{row.tgl}</td>
                        <td className="py-3">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${row.statusColor}`}>
                            {row.status}
                          </span>
                        </td>
                        <td className="py-3">
                          <button className="text-xs text-primary hover:underline flex items-center gap-1">
                            Detail <ExternalLink className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "ajukan" && (
            <div>
              <h2 className="font-bold text-foreground mb-4">Ajukan Layanan Baru</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SERVICES.flatMap((cat) =>
                  cat.items.map((item) => (
                    <button
                      key={item.name}
                      className="flex items-center gap-3 p-4 rounded-xl border border-border bg-secondary/30 hover:border-primary/30 hover:bg-secondary text-left transition-all group"
                    >
                      <div className={`w-8 h-8 rounded-lg ${cat.iconBg} flex items-center justify-center flex-shrink-0`}>
                        <cat.icon className={`w-4 h-4 ${cat.iconColor}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">{item.name}</div>
                        <div className="text-xs text-muted-foreground">{cat.category}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary flex-shrink-0" />
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === "profil" && (
            <div className="max-w-lg">
              <h2 className="font-bold text-foreground mb-4">Data Mahasiswa</h2>
              <div className="space-y-3">
                {[
                  ["Nama Lengkap", "Ahmad Ridwan"],
                  ["NIM", "20210101001"],
                  ["Program Studi", "Teknik Informatika"],
                  ["Angkatan", "2021"],
                  ["Semester", "7 (Aktif)"],
                  ["Dosen Pembimbing", "Dr. Budi Santoso, M.Kom"],
                  ["Email Kampus", "ahmad.ridwan@mahasiswa.unusa.ac.id"],
                  ["Status", "Aktif"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center gap-4 py-2 border-b border-border last:border-0">
                    <span className="text-xs text-muted-foreground w-36 flex-shrink-0">{label}</span>
                    <span className="text-sm font-semibold text-foreground">{value}</span>
                  </div>
                ))}
              </div>
              <button className="mt-6 flex items-center gap-2 text-sm text-primary font-semibold">
                <Download className="w-4 h-4" /> Unduh Kartu Mahasiswa Digital
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
