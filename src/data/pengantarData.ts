export interface GuideSectionItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  content: string[];
  quotes?: { text: string; source: string }[];
}

export const GUIDE_SECTIONS: GuideSectionItem[] = [
  {
    id: "kata-pengantar",
    title: "Kata Pengantar",
    subtitle: "Ungkapan rasa syukur dan tujuan program Peluklah Nikmatmu Sebelum Menjadi Kenangan.",
    icon: "BookOpen",
    content: [
      "Alhamdulillahi Rabbil 'Alamin. Segala puji dan syukur mempersembahkan keagungan bagi Allah, Tuhan semesta alam, yang senantiasa mencurahkan samudra karunia dan kasih sayang-Nya tanpa henti kepada setiap hamba-Nya—baik di kala kita tertegun menyadarinya, maupun saat jiwa kita sedang terbuai dalam kealpaan.",
      "Program dan Paket 'PELUKLAH NIKMATMU SEBELUM MENJADI KENANGAN' ini dihadirkan dengan satu penekanan utama: sebagai wahana interaktif untuk penulisan jurnal syukur dan muhasabah diri harian. Ini bukanlah sekadar bacaan teoretis yang berlalu begitu saja, melainkan sebuah seruan jiwa untuk mendekap erat setiap nikmat Allah sebelum ia berganti menjadi sekadar kenangan yang disesali.",
      "Melalui rutinitas mencatat dan merefleksikan kesyukuran, kita sedang melatih kepekaan mata hati untuk menelusuri jejak-jejak keindahan cinta Allah yang kerap tersembunyi di setiap sendi kehidupan. Untuk memperkaya dan memandu kedalaman pengisian jurnal Anda, kami menyediakan E-Book, Slide Presentasi, dan Audio Pembahasan sebagai bahan dukungan dan rujukan muhasabah yang utuh.",
      "Semoga dengan ketulusan dan keterlibatan aktif dalam mengisi jurnal muhasabah ini, Allah melembutkan hati kita yang keras, menuntun kita menuju kejernihan rida atas segala ketetapan-Nya, serta mencatat nama kita di langit sebagai hamba-hamba-Nya yang sejati dalam bersyukur (Abdan Syakura)."
    ],
    quotes: [
      {
        text: "Dan jika kamu menghitung-hitung nikmat Allah, niscaya kamu tidak akan dapat menentukan jumlahnya. Sesungguhnya Allah benar-benar Maha Pengampun lagi Maha Penyayang.",
        source: "QS. An-Nahl: 18"
      }
    ]
  },
  {
    id: "petunjuk-penggunaan",
    title: "Petunjuk Penggunaan Jurnal & Bahan Dukungan",
    subtitle: "Cara maksimal memanfaatkan Jurnal Utama dan Bahan Dukungan (Ebook, Slide, Audio) untuk muhasabah harian Anda.",
    icon: "HelpCircle",
    content: [
      "1. FOKUS UTAMA - JURNAL & MUHASABAH DIGITAL: Gunakan fitur Jurnal Muhasabah interaktif di platform ini untuk mengisi refleksi syukur harian, evaluasi muhasabah, dan mencetak lembar kerja A4/PDF.",
      "2. BAHAN DUKUNGAN - E-BOOK (Buku Digital): Baca setiap bab sebagai rujukan materi dan inspirasi 20 rincian nikmat di setiap babnya sebelum menulis jurnal.",
      "3. BAHAN DUKUNGAN - SLIDE VISUAL (Presentasi): Gunakan slide sebagai resume cepat visual untuk bahan pemicu renungan harian Anda.",
      "4. BAHAN DUKUNGAN - AUDIO PEMBAHASAN: Dengarkan audio saat beristirahat atau dalam perjalanan untuk memandu perenungan sebelum mencatat di jurnal.",
      "5. LEMBAR JURNAL PRINTABLE: Unduh atau cetak lembar kerja printable fisik jika Anda menyukai metode penulisan tangan langsung."
    ]
  },
  {
    id: "bab-pendahuluan",
    title: "Bab Pendahuluan: Membuka Mata Hati",
    subtitle: "Mengenali nikmat Allah di balik rutinitas yang dianggap biasa dan sederhana.",
    icon: "Eye",
    content: [
      "Sering kali manusia terjebak dalam 'hedonic adaptation'—sebuah kecenderungan psikologis di mana hal-hal luar biasa yang kita miliki berubah menjadi biasa saja hanya karena kita mengalaminya setiap hari.",
      "Kita lupa bahwa bisa melihat matahari pagi adalah keajaiban bagi mereka yang kehilangan penglihatan. Kita lupa bahwa bisa melangkah ke kamar mandi tanpa bantuan orang lain adalah impian terbesar dari saudara kita yang sedang terbaring di rumah sakit.",
      "Bab Pendahuluan ini mengajak kita untuk menundukkan ego, melambatkan ritme hidup sejenak, dan melihat kembali 'harta karun' yang selama ini kita abaikan. Bersyukur bukan hanya saat mendapat rezeki nomplok atau promosi jabatan, tapi bersyukur atas nikmatnya beriman, nikmatnya bernapas, dan nikmatnya diberi kesempatan bertaubat hari ini."
    ],
    quotes: [
      {
        text: "Sesungguhnya jika kamu bersyukur, pasti Kami akan menambah (nikmat) kepadamu, dan jika kamu mengingkari (nikmat-Ku), maka sesungguhnya azab-Ku sangat pedih.",
        source: "QS. Ibrahim: 7"
      }
    ]
  },
  {
    id: "bab-penutup",
    title: "Bab Penutup & Doa Syukur",
    subtitle: "Setitik air dari luasnya samudra nikmat Allah serta komitmen melanjutkan kebiasaan bersyukur.",
    icon: "HeartHandshake",
    content: [
      "Seribu nikmat yang tercantum dalam 50 Bab ini hanyalah setitik air di samudra kasih sayang Allah. Tidak akan pernah cukup tinta dan kertas di dunia untuk menuliskan kebaikan-Nya kepada kita.",
      "Pesan akhir dari perjalanan muhasabah ini adalah: jadikan syukur sebagai gaya hidup (lifestyle), bukan sekadar ucapan sesaat. Ketika syukur menjadi watak, maka ketenangan adalah hadiahnya.",
      "Mari berkomitmen untuk terus melatih hati, menjaga lisan, dan menggunakan setiap anggota tubuh serta harta kita untuk ketaatan kepada Sang Pemberi Nikmat."
    ],
    quotes: [
      {
        text: "Ya Tuhanku, berilah aku ilham untuk tetap mensyukuri nikmat-Mu yang telah Engkau anugerahkan kepadaku dan kepada kedua orang tuaku dan untuk mengerjakan amal saleh yang Engkau ridhai; dan masukkanlah aku dengan rahmat-Mu ke dalam golongan hamba-hamba-Mu yang saleh.",
        source: "Doa Nabi Sulaiman AS (QS. An-Naml: 19)"
      }
    ]
  }
];

export const DAILY_BLESSINGS_QUOTES = [
  { number: 1, title: "Nikmat Hidayah Iman", desc: "Nikmat terbesar dalam hidup adalah ketika hati kita dipilih Allah untuk mengenal dan mencintai-Nya." },
  { number: 23, title: "Nikmat Detak Jantung", desc: "Jantung kita berdetak sekitar 100.000 kali sehari tanpa perlu kita perintahkan atau kita ingat." },
  { number: 45, title: "Nikmat Udara Pagi", desc: "Oksigen jernih yang masuk ke paru-paru kita setiap detik adalah karunia yang tak pernah ditagih biayanya." },
  { number: 105, title: "Nikmat Senyum Ibu & Ayah", desc: "Kehadiran dan doa dari orang tua yang senantiasa menjadi payung perlindungan dalam setiap ikhtiar kita." },
  { number: 125, title: "Nikmat Rezeki yang Halal", desc: "Sesuap nasi yang didapatkan dengan keringat kejujuran membawa keberkahan dan ketenangan bagi keluarga." },
  { number: 205, title: "Nikmat Rumah yang Aman", desc: "Atap sederhana yang melindungi kita dari terik matahari dan derasnya hujan di kala malam." },
  { number: 305, title: "Nikmat Kesabaran dalam Ujian", desc: "Kemampuan untuk tetap tersenyum dan bertawakal saat menghadapi cobaan adalah bukti kemuliaan jiwa." },
  { number: 325, title: "Nikmat Pintu Taubat", desc: "Sebesar apapun kesalahan kita di masa lalu, Allah selalu membuka pintu ampunan-Nya seluas langit dan bumi." },
  { number: 425, title: "Nikmat Ketenangan Shalat", desc: "Waktu sujud di mana kita membisikkan doa ke bumi dan didengar oleh penghuni langit." },
  { number: 545, title: "Nikmat Hati yang Qanaah", desc: "Merasa cukup dan bersyukur atas apa yang ada membuat kita merasa menjadi orang terkaya di dunia." },
  { number: 645, title: "Nikmat Tidur Nyenyak", desc: "Istirahat malam yang meregenerasi tubuh, menghilangkan penat, dan mempersiapkan kita untuk hari esok." },
  { number: 845, title: "Nikmat Negeri yang Damai", desc: "Kebebasan untuk beribadah dan berkumpul bersama keluarga di tanah air tanpa rasa takut akan peperangan." }
];
