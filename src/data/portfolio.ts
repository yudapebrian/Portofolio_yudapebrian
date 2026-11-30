export interface ProjectImage {
  src: string;
  caption: string;
}

export interface ProjectVideo {
  src: string;
  caption: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  period: string;
  label: string;
  summary: string;
  role: string;
  tools: string[];
  highlights: string[];
  images: ProjectImage[];
  videos?: ProjectVideo[];
  links: ProjectLink[];
}

export interface JourneyItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  file: string;
  type: 'pdf' | 'image';
}

export interface TechItem {
  name: string;
  category: string;
  color: string;
  iconKey: string;
}

export const portfolioData = {
  brand: 'Yuda.dev',
  name: 'Yuda Pebrian',
  firstName: 'Yuda',
  lastName: 'Pebrian',
  headline: 'Broadcast & Livestream Operations Enthusiast',
  subheadline: 'Informatics Graduate',
  typingRoles: [
    'Broadcast & Livestream Enthusiast',
    'Informatics Graduate (S.Kom.)',
    'Multimedia & Video Editor',
    'IoT & Technical Support',
  ],
  heroSummary:
    'OBS Studio setup, live stream operations, short-form video editing, PC hardware troubleshooting, and ESP32 IoT systems.',
  heroSkills: ['OBS Studio', 'YouTube Live', 'Video Editing', 'ESP32 & IoT', 'PC Hardware'],
  profileImage: '/images/foto yuda transparant half body.png',
  aboutPortrait: '/images/foto yuda jas sedada.png',
  cvUrl: '/images/CV_ATS_YUDA PEBRIAN.pdf',
  email: 'yuda.pebrian01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yuda-pebrian',
  tiktok: 'https://www.tiktok.com/@aduyy_03',
  youtube: 'https://www.youtube.com/@yudapebrian/streams',
  location: 'Tangerang, Indonesia',

  aboutBio:
    'Saya Yuda Pebrian, lulusan S1 Teknik Informatika Universitas Pamulang (Februari 2026, IPK 3.46) yang memiliki ketertarikan kuat pada operasional broadcast, livestreaming, dan produksi konten digital. Memiliki pengalaman praktik mandiri menggunakan OBS Studio serta membuat dan mengedit konten video pendek untuk media sosial, yang dipadukan dengan pemahaman teknis perangkat komputer, troubleshooting dasar, dan pengembangan proyek IoT.',

  focusTitle: 'Broadcast & IT',

  journey: [
    {
      id: 'apip-collection',
      title: 'Operator Desain Grafis & Produksi',
      subtitle: 'Apip Collection 3 • Industri Garmen & Tekstil',
      period: 'Nov 2022 – Mar 2025',
      location: 'Pengalaman Kerja',
      bullets: [
        'Membuat desain bordir komputer (computerized embroidery) dan desain grafis pakaian sesuai kebutuhan pelanggan.',
        'Menyiapkan dan menyesuaikan file desain digital sebelum masuk ke tahap produksi.',
        'Mengoperasikan mesin printer DTF (Direct to Film) serta mesin heat press untuk transfer desain ke garmen.',
        'Menggunakan komputer untuk pengolahan desain dan mendukung kelancaran operasional produksi harian.',
      ],
    },
    {
      id: 'unpam',
      title: 'S1 Teknik Informatika',
      subtitle: 'Universitas Pamulang',
      period: '2021 – Feb 2026',
      location: 'Tangerang Selatan • IPK 3.46',
      bullets: [
        'Menyelesaikan studi sarjana Teknik Informatika dengan IPK 3.46 pada Februari 2026.',
        'Mengembangkan sistem pemantauan kualitas udara berbasis IoT (ESP32) untuk Tugas Akhir.',
        'Memperdalam pemahaman perangkat keras komputer, jaringan dasar, dan pengembangan web.',
        'Aktif dalam kegiatan akademik dan pengabdian masyarakat berbasis teknologi.',
      ],
    },
    {
      id: 'skripsi-iot',
      title: 'Tugas Akhir — IoT Air Quality Monitoring',
      subtitle: 'Studi Kasus: Komplek Wisma Tajur',
      period: '2025 – 2026',
      location: 'Kota Tangerang',
      bullets: [
        'Merancang sistem pemantauan polusi udara real-time menggunakan mikrokontroler ESP32 dan sensor kualitas udara.',
        'Mengintegrasikan pengiriman data sensor secara langsung ke database cloud untuk pemantauan jarak jauh.',
        'Membangun dashboard web untuk menampilkan pembacaan sensor dan riwayat data polusi udara.',
        'Melakukan pengujian perangkat keras dan kalibrasi pembacaan di lingkungan Komplek Wisma Tajur.',
      ],
    },
    {
      id: 'pkm-ai',
      title: 'PKM — Pemanfaatan Artificial Intelligence',
      subtitle: 'MTs Al-Hamidiyah',
      period: '2024',
      location: 'Pengabdian Kepada Masyarakat',
      bullets: [
        'Mengikuti kegiatan PKM bertema Pemanfaatan Artificial Intelligence dalam Dunia Pendidikan.',
        'Berperan dalam dokumentasi kegiatan serta membantu dan mengarahkan murid selama sesi praktik.',
        'Mendampingi peserta dalam memahami pengenalan dan penggunaan tools AI secara terarah.',
        'Menyusun dokumentasi visual pelaksanaan program di lingkungan sekolah.',
      ],
    },
    {
      id: 'livestream-content',
      title: 'Praktik Livestreaming & Short-Form Video',
      subtitle: 'Proyek Mandiri (YouTube & TikTok)',
      period: 'Mandiri',
      location: 'OBS Studio • @aduyy_03',
      bullets: [
        'Melakukan praktik livestreaming mandiri melalui kanal YouTube (@yudapebrian) menggunakan OBS Studio.',
        'Mengatur scene, sumber audio/video, overlay dasar, serta melakukan pengecekan teknis sebelum siaran.',
        'Membuat dan mengedit konten video pendek untuk media sosial TikTok (@aduyy_03).',
        'Melakukan cutting klip, pemilihan footage, sinkronisasi audio, dan publikasi konten.',
      ],
    },
  ] as JourneyItem[],

  projects: [
    {
      id: 'iot-project',
      title: 'IoT Air Quality Monitoring',
      category: 'Tugas Akhir • Hardware & Web',
      period: '2025 – 2026',
      label: 'Tugas Akhir',
      summary:
        'Perancangan Sistem Pemantauan Polusi Udara Menggunakan Teknologi Internet of Things (IoT) untuk Mendeteksi dan Mengukur Kualitas Udara Secara Real-Time di Kota Tangerang (Studi Kasus: Komplek Wisma Tajur). Menggunakan ESP32, sensor kualitas udara, dan dashboard web.',
      role: 'Perancang Perangkat & Pengembang Web Dashboard',
      tools: ['ESP32', 'Sensor Kualitas Udara', 'Web Dashboard', 'Arduino IDE'],
      highlights: [
        'Pembacaan kualitas udara secara real-time melalui modul ESP32 dan sensor',
        'Tampilan dashboard web untuk monitoring kondisi udara dan riwayat data',
      ],
      images: [
        { src: '/images/IOT Skripsi website 1.png', caption: 'Dashboard web pemantauan real-time' },
        { src: '/images/IOT Skripsi website 2.png', caption: 'Tampilan riwayat data sensor' },
        { src: '/images/alat IOT Skripsi.jpg', caption: 'Rangkaian perangkat ESP32 dan sensor' },
        { src: '/images/alat IOT Skripsi 2.jpg', caption: 'Prototype alat pemantau kualitas udara' },
      ],
      links: [],
    },
    {
      id: 'livestream',
      title: 'Praktik Livestreaming Mandiri',
      category: 'Broadcast & Livestream',
      period: 'Praktik Mandiri',
      label: 'Praktik Mandiri',
      summary:
        'Praktik operasional siaran langsung secara mandiri menggunakan OBS Studio dan YouTube Live. Mencakup penyusunan scene, pengaturan sumber audio dan video, serta pengecekan teknis setup sebelum siaran berlangsung.',
      role: 'Technical Operator & Streamer (Mandiri)',
      tools: ['OBS Studio', 'YouTube Live', 'Audio/Video Routing'],
      highlights: [
        'Pengaturan scene dan transisi di OBS Studio',
        'Pengujian koneksi stream dan pengecekan sumber audio/video',
      ],
      images: [
        { src: '/images/Screenshot OBS Studio.png', caption: 'Tampilan OBS Studio dengan scene aktif' },
        { src: '/images/Screenshot YouTube Live.png', caption: 'Halaman tab Live / Streams YouTube' },
      ],
      links: [
        { label: 'YouTube Streams', url: 'https://www.youtube.com/@yudapebrian/streams' },
      ],
    },
    {
      id: 'video-editing',
      title: 'Video Editing & Short-Form Content',
      category: 'Video & Content • TikTok',
      period: 'Konten Mandiri',
      label: 'Video Editing',
      summary:
        'Pembuatan dan pengeditan konten video pendek untuk media sosial TikTok (@aduyy_03). Meliputi 3D motion tracking, efek kamera, cutting klip, sinkronisasi audio, dan pengemasan konten.',
      role: 'Video Editor & Content Creator',
      tools: ['TikTok', '3D Tracker', 'Camera Effects', 'Short-form Editing'],
      highlights: [
        'Penerapan 3D tracker, efek kamera, dan transisi ritmis pada video pendek',
        'Pemilihan footage, cutting klip, serta publikasi melalui akun TikTok @aduyy_03',
      ],
      images: [
        { src: '/images/timeline editing.png', caption: 'Timeline proses editing video' },
      ],
      videos: [
        { src: '/images/tiktok video diting 3d tracker.mp4', caption: 'Editing Video 3D Tracker' },
        { src: '/images/tiktok video editing game.mp4', caption: 'Editing Video Game Short-Form' },
        { src: '/images/tiktok video editing kamera efek.mp4', caption: 'Editing Video Kamera Efek' },
      ],
      links: [
        { label: 'TikTok @aduyy_03', url: 'https://www.tiktok.com/@aduyy_03' },
      ],
    },
    {
      id: 'apip-work',
      title: 'Pengalaman Kerja — Apip Collection 3',
      category: 'Produksi Garmen & Desain Grafis',
      period: 'Nov 2022 – Mar 2025',
      label: 'Pengalaman Kerja',
      summary:
        'Bekerja sebagai Operator Desain Grafis & Produksi di Apip Collection 3. Menangani persiapan desain digital, desain bordir komputer, desain grafis pakaian, serta pengoperasian mesin printer DTF dan mesin heat press untuk produksi garmen.',
      role: 'Operator Desain Grafis & Produksi',
      tools: ['Desain Bordir Komputer', 'Desain Grafis', 'Printer DTF', 'Mesin Heat Press'],
      highlights: [
        'Menyiapkan desain bordir komputer dan grafis pakaian sesuai permintaan pelanggan',
        'Mengoperasikan mesin printer DTF dan mesin heat press dalam alur produksi harian',
      ],
      images: [
        { src: '/images/kerja di apip 1.jpeg', caption: 'Dokumentasi operasional produksi di Apip Collection 3' },
        { src: '/images/kerja di apip 2.jpeg', caption: 'Proses persiapan desain dan produksi garmen' },
        { src: '/images/kerja di apip 3.jpeg', caption: 'Aktivitas produksi dan pengecekan hasil cetak' },
        { src: '/images/kerja di apip 4.jpeg', caption: 'Dokumentasi perangkat kerja dan produksi' },
        { src: '/images/kerja di apip 5.jpeg', caption: 'Proses pengerjaan desain dan produksi' },
      ],
      videos: [
        { src: '/images/video heat press .mp4', caption: 'Dokumentasi Pengoperasian Mesin Heat Press' },
      ],
      links: [],
    },
    {
      id: 'pkm-ai',
      title: 'PKM Pemanfaatan AI dalam Pendidikan',
      category: 'Pengabdian Masyarakat • MTs Al-Hamidiyah',
      period: '2024',
      label: 'PKM',
      summary:
        'Kegiatan Pengabdian Kepada Masyarakat (PKM) di MTs Al-Hamidiyah tahun 2024 dengan tema Pemanfaatan Artificial Intelligence dalam Dunia Pendidikan. Berkontribusi pada dokumentasi kegiatan serta membantu dan mengarahkan murid.',
      role: 'Dokumentasi & Pendampingan Murid',
      tools: ['AI Tools', 'Dokumentasi Foto/Video', 'Pendampingan'],
      highlights: [
        'Mendokumentasikan rangkaian kegiatan edukasi pemanfaatan AI di MTs Al-Hamidiyah',
        'Membantu dan mengarahkan murid secara langsung selama sesi berlangsung',
      ],
      images: [
        { src: '/images/pkm ai 1.jpeg', caption: 'Dokumentasi kegiatan PKM di MTs Al-Hamidiyah' },
        { src: '/images/pkm ai 2.jpeg', caption: 'Sesi penyampaian materi PKM AI' },
        { src: '/images/pkm ai 3.jpg', caption: 'Pendampingan dan foto bersama peserta' },
      ],
      links: [],
    },
  ] as ProjectItem[],

  certificates: [
    {
      id: 'bnsp',
      title: 'Sertifikat Kompetensi BNSP',
      issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
      year: 'Terverifikasi',
      file: '/images/serti kompeten bnsp.pdf',
      type: 'pdf',
    },
  ] as CertificateItem[],

  techStack: [
    { name: 'OBS Studio', category: 'Broadcast', color: '#38bdf8', iconKey: 'obs' },
    { name: 'YouTube Live', category: 'Streaming', color: '#ef4444', iconKey: 'youtube' },
    { name: 'Video Editing', category: 'Content', color: '#22d3ee', iconKey: 'video' },
    { name: 'TikTok', category: 'Social', color: '#f43f5e', iconKey: 'tiktok' },
    { name: 'ESP32 / IoT', category: 'Hardware', color: '#34d399', iconKey: 'cpu' },
    { name: 'PC Hardware', category: 'IT Support', color: '#60a5fa', iconKey: 'wrench' },
    { name: 'Web Tech', category: 'Frontend', color: '#38bdf8', iconKey: 'code' },
    { name: 'Audio Setup', category: 'Broadcast', color: '#a3e635', iconKey: 'mic' },
    { name: 'AI Tools', category: 'Productivity', color: '#2dd4bf', iconKey: 'sparkles' },
  ] as TechItem[],
};
