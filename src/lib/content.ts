// src/lib/content.ts
// ⚠️ SEMUA konten di bawah ini adalah CONTOH/placeholder.
// Ganti dengan berita, artikel, khutbah, dan majelis asli PCM Wedi.
// `populer` = jumlah dibaca (untuk urutan "Terpopuler"), isi angka bebas.

export type Post = {
  slug: string;
  judul: string;
  tanggal: string;
  kategori: string;
  gambar: string;
  ringkasan: string;
  isi: string[];
  populer: number;
};

export type BagianKhutbah = {
  judul: string;
  isi: string[];
};

export type Khutbah = {
  slug: string;
  judul: string;
  tanggal: string;
  tema: string;
  penulis: string;
  gambar: string;
  ringkasan: string;
  bagian: BagianKhutbah[];
  populer: number;
};

export type Majelis = {
  slug: string;
  nama: string;
  singkatan: string;
  deskripsi: string;
  tugas: string[];
  program: string[];
};

export type Prm = {
  slug: string;
  nama: string;
  alamat: string;
  ketua: string;
  deskripsi: string;
};

export type Ortom = {
  slug: string;
  nama: string;
  singkatan: string;
  deskripsi: string;
  logo: string;
};

// Deteksi teks Arab (untuk render dengan font Amiri + RTL)
export function isArabic(text: string) {
  return /[\u0600-\u06FF]/.test(text);
}

/* ─────────────── BERITA ─────────────── */

export const berita: Post[] = [
  {
    slug: "pengajian-ahad-rutin",
    judul: "Pengajian Ahad Rutin Warga Muhammadiyah Wedi",
    tanggal: "18 November 2026",
    kategori: "Dakwah",
    gambar: "/covers/berita-01.svg",
    ringkasan:
      "Pengajian Ahad rutin kembali digelar sebagai sarana pembinaan jamaah dan silaturahmi antar ranting di Kecamatan Wedi.",
    isi: [
      "Pengajian Ahad rutin warga Muhammadiyah Kecamatan Wedi kembali digelar dengan dihadiri jamaah dari berbagai ranting. Kegiatan ini menjadi ajang pembinaan keagamaan sekaligus mempererat tali silaturahmi antar warga persyarikatan.",
      "Dalam pengajian tersebut disampaikan tausiyah tentang pentingnya istiqamah dalam beribadah dan berdakwah. Para jamaah tampak antusias mengikuti kajian dari awal hingga selesai.",
      "Diharapkan kegiatan rutin ini terus berjalan secara konsisten dan semakin banyak jamaah yang hadir, sehingga dakwah pencerahan dapat menjangkau seluruh lapisan masyarakat Kecamatan Wedi.",
    ],
    populer: 128,
  },
  {
    slug: "khitanan-massal",
    judul: "Khitanan Massal untuk Warga Kecamatan Wedi",
    tanggal: "10 November 2026",
    kategori: "Kesehatan",
    gambar: "/covers/berita-02.svg",
    ringkasan:
      "PCM Wedi menggelar khitanan massal sebagai wujud pelayanan kesehatan bagi warga yang membutuhkan.",
    isi: [
      "Pimpinan Cabang Muhammadiyah Wedi menyelenggarakan khitanan massal yang diikuti puluhan peserta. Kegiatan ini merupakan bagian dari pelayanan kesehatan yang rutin diadakan persyarikatan.",
      "Selain proses khitanan, panitia juga memberikan pembinaan kesehatan dan santunan bagi para peserta. Kegiatan ini terselenggara berkat kerja sama dengan tenaga medis dan para relawan.",
      "Program khitanan massal ini diharapkan dapat meringankan beban warga dan menjadi sarana mendekatkan Muhammadiyah kepada masyarakat sekitar.",
    ],
    populer: 96,
  },
  {
    slug: "santunan-dhuafa",
    judul: "Santunan Kaum Dhuafa Menyambut Ramadhan",
    tanggal: "2 November 2026",
    kategori: "Sosial",
    gambar: "/covers/berita-03.svg",
    ringkasan:
      "Penyaluran santunan bagi kaum dhuafa dilakukan sebagai wujud kepedulian sosial menjelang bulan suci Ramadhan.",
    isi: [
      "Menjelang bulan suci Ramadhan, PCM Wedi menyalurkan santunan kepada kaum dhuafa dan keluarga yang membutuhkan di wilayah Kecamatan Wedi.",
      "Bantuan yang diberikan dihimpun dari zakat, infak, dan sedekah warga persyarikatan. Penyaluran dilakukan langsung kepada penerima manfaat secara tepat sasaran.",
      "Kegiatan sosial ini merupakan wujud nyata amar ma'ruf dan kepedulian Muhammadiyah terhadap sesama, sekaligus meringankan beban masyarakat kurang mampu.",
    ],
    populer: 84,
  },
  {
    slug: "milad-muhammadiyah",
    judul: "Milad Muhammadiyah Diperingati dengan Khidmat",
    tanggal: "28 Oktober 2026",
    kategori: "Persyarikatan",
    gambar: "/covers/berita-07.svg",
    ringkasan:
      "Warga Muhammadiyah Wedi memperingati milad persyarikatan dengan berbagai kegiatan keagamaan dan sosial.",
    isi: [
      "Warga Muhammadiyah Kecamatan Wedi memperingati milad persyarikatan dengan menggelar serangkaian kegiatan keagamaan, mulai dari pengajian hingga bakti sosial.",
      "Peringatan milad menjadi momentum untuk merefleksikan kembali kiprah persyarikatan dalam mencerdaskan dan menyejahterakan umat.",
    ],
    populer: 135,
  },
  {
    slug: "cerdas-cermat-islami",
    judul: "Lomba Cerdas Cermat Islami Pelajar Muhammadiyah",
    tanggal: "20 Oktober 2026",
    kategori: "Pendidikan",
    gambar: "/covers/berita-05.svg",
    ringkasan:
      "Lomba cerdas cermat Islami digelar untuk mengasah pengetahuan keislaman para pelajar.",
    isi: [
      "Lomba cerdas cermat Islami diikuti pelajar dari berbagai sekolah Muhammadiyah di wilayah Wedi. Ajang ini menjadi sarana mengasah pemahaman keislaman sekaligus menumbuhkan semangat belajar.",
      "Para peserta tampil antusias menjawab soal-soal seputar Al-Qur'an, ibadah, dan kemuhammadiyahan.",
    ],
    populer: 110,
  },
  {
    slug: "pembinaan-ranting",
    judul: "Pembinaan Ranting Se-Kecamatan Wedi",
    tanggal: "12 Oktober 2026",
    kategori: "Organisasi",
    gambar: "/covers/berita-04.svg",
    ringkasan:
      "Pembinaan ranting digelar untuk memperkuat konsolidasi dan gerakan dakwah di tingkat ranting.",
    isi: [
      "PCM Wedi menggelar pembinaan ranting se-Kecamatan Wedi untuk memperkuat konsolidasi organisasi dan menyamakan langkah gerakan dakwah.",
      "Dalam pembinaan ini dibahas strategi penguatan jamaah dan program kerja masing-masing ranting.",
    ],
    populer: 72,
  },
  {
    slug: "bakti-sosial-sungai",
    judul: "Bakti Sosial Bersih Lingkungan dan Sungai",
    tanggal: "5 Oktober 2026",
    kategori: "Sosial",
    gambar: "/covers/berita-06.svg",
    ringkasan:
      "Bakti sosial bersih lingkungan digelar sebagai wujud kepedulian terhadap kelestarian alam.",
    isi: [
      "Warga Muhammadiyah Wedi bersama masyarakat melaksanakan bakti sosial membersihkan lingkungan dan aliran sungai di wilayah Kecamatan Wedi.",
      "Kegiatan ini menumbuhkan kesadaran menjaga kebersihan dan kelestarian lingkungan sebagai bagian dari ajaran Islam.",
    ],
    populer: 58,
  },
];

/* ─────────────── ARTIKEL ─────────────── */

export const artikel: Post[] = [
  {
    slug: "memaknai-amar-maruf-nahi-munkar",
    judul: "Memaknai Amar Ma'ruf Nahi Munkar dalam Kehidupan Sehari-hari",
    tanggal: "15 November 2026",
    kategori: "Dakwah",
    gambar: "/covers/artikel-01.svg",
    ringkasan:
      "Amar ma'ruf nahi munkar bukan sekadar slogan, melainkan panggilan untuk menghadirkan kebaikan di tengah masyarakat.",
    isi: [
      "Amar ma'ruf nahi munkar adalah inti dari gerakan dakwah Muhammadiyah. Keduanya mengajak umat untuk menyuruh kepada kebaikan dan mencegah dari kemungkaran secara bijaksana.",
      "Dalam kehidupan sehari-hari, amar ma'ruf dapat dimulai dari hal sederhana: jujur dalam bekerja, menjaga silaturahmi, dan menebar manfaat kepada sesama. Adapun nahi munkar dilakukan dengan cara yang santun dan penuh hikmah.",
      "Sebagai umat terbaik (kuntum khaira ummah), setiap muslim dipanggil untuk menjadi teladan. Dakwah tidak selalu di atas mimbar, tetapi juga melalui keteladanan nyata di lingkungan masing-masing.",
    ],
    populer: 150,
  },
  {
    slug: "peran-muhammadiyah-pendidikan",
    judul: "Peran Muhammadiyah dalam Mencerdaskan Kehidupan Bangsa",
    tanggal: "8 November 2026",
    kategori: "Pendidikan",
    gambar: "/covers/artikel-02.svg",
    ringkasan:
      "Sejak awal berdiri, pendidikan menjadi pilar utama gerakan Muhammadiyah dalam mencerdaskan kehidupan bangsa.",
    isi: [
      "Muhammadiyah sejak awal berdiri menempatkan pendidikan sebagai pilar utama gerakannya. Melalui amal usaha pendidikan, persyarikatan berkontribusi mencerdaskan kehidupan bangsa dari generasi ke generasi.",
      "Di tingkat cabang, amal usaha pendidikan seperti TK ABA dan sekolah Muhammadiyah menjadi ujung tombak dakwah pencerahan. Nilai-nilai keislaman dan kemuhammadiyahan ditanamkan sejak dini kepada para peserta didik.",
      "Tantangan zaman menuntut lembaga pendidikan Muhammadiyah untuk terus berbenah, menjaga mutu, dan tetap relevan bagi masyarakat di sekitarnya.",
    ],
    populer: 88,
  },
  {
    slug: "masyarakat-islam-sebenar-benarnya",
    judul: "Membangun Masyarakat Islam yang Sebenar-benarnya",
    tanggal: "1 November 2026",
    kategori: "Pemikiran",
    gambar: "/covers/artikel-03.svg",
    ringkasan:
      "Visi besar Muhammadiyah adalah mewujudkan masyarakat Islam yang sebenar-benarnya melalui dakwah pencerahan.",
    isi: [
      "Masyarakat Islam yang sebenar-benarnya adalah visi besar Muhammadiyah yang dirumuskan sejak awal berdirinya. Visi ini menuntut umat untuk menjadikan nilai-nilai Islam hidup dalam seluruh aspek kehidupan.",
      "Mewujudkannya bukan perkara instan. Dibutuhkan gerakan yang istiqamah dalam pendidikan, kesehatan, sosial, dan dakwah secara berkelanjutan.",
      "PCM Wedi sebagai bagian dari persyarikatan turut mengemban amanah ini melalui amal usaha dan kegiatan yang menyentuh langsung kebutuhan masyarakat.",
    ],
    populer: 95,
  },
  {
    slug: "akhlak-rasulullah",
    judul: "Meneladani Akhlak Rasulullah dalam Keseharian",
    tanggal: "25 Oktober 2026",
    kategori: "Pemikiran",
    gambar: "/covers/artikel-07.svg",
    ringkasan:
      "Akhlak Rasulullah adalah teladan tertinggi yang patut dijadikan pedoman dalam berinteraksi sehari-hari.",
    isi: [
      "Rasulullah shallallahu 'alaihi wa sallam adalah teladan terbaik dalam akhlak. Kejujuran, kasih sayang, dan kesabaran beliau menjadi pedoman abadi bagi umat.",
      "Meneladani akhlak beliau dimulai dari hal sederhana: berkata jujur, menepati janji, dan menyayangi sesama makhluk.",
    ],
    populer: 118,
  },
  {
    slug: "zakat-pemberdayaan-umat",
    judul: "Zakat dan Pemberdayaan Ekonomi Umat",
    tanggal: "16 Oktober 2026",
    kategori: "Sosial",
    gambar: "/covers/artikel-05.svg",
    ringkasan:
      "Zakat bukan sekadar ibadah ritual, tetapi instrumen pemberdayaan ekonomi yang menyejahterakan umat.",
    isi: [
      "Zakat memiliki peran strategis dalam pemberdayaan ekonomi umat. Dana zakat yang dikelola dengan baik dapat mengangkat mustahik menjadi muzakki.",
      "Lazismu sebagai lembaga amil zakat Muhammadiyah mengelola dana zakat, infak, dan sedekah secara profesional dan transparan.",
    ],
    populer: 81,
  },
  {
    slug: "mendidik-generasi-qurani",
    judul: "Mendidik Generasi Qur'ani Sejak Dini",
    tanggal: "22 Oktober 2026",
    kategori: "Pendidikan",
    gambar: "/covers/artikel-04.svg",
    ringkasan:
      "Pendidikan Al-Qur'an sejak dini menjadi fondasi membentuk generasi yang berakhlak mulia.",
    isi: [
      "Menanamkan kecintaan kepada Al-Qur'an sejak dini adalah investasi terbaik bagi masa depan generasi. Anak yang dekat dengan Al-Qur'an tumbuh menjadi pribadi yang berkarakter.",
      "Orang tua dan lembaga pendidikan memiliki peran besar dalam membiasakan anak membaca dan memahami Al-Qur'an.",
    ],
    populer: 74,
  },
  {
    slug: "kepemimpinan-islam",
    judul: "Kepemimpinan dalam Perspektif Islam",
    tanggal: "9 Oktober 2026",
    kategori: "Pemikiran",
    gambar: "/covers/artikel-06.svg",
    ringkasan:
      "Islam memandang kepemimpinan sebagai amanah yang akan dipertanggungjawabkan di hadapan Allah.",
    isi: [
      "Dalam Islam, kepemimpinan adalah amanah, bukan sekadar kekuasaan. Setiap pemimpin akan dimintai pertanggungjawaban atas yang dipimpinnya.",
      "Pemimpin yang baik adalah yang melayani, adil, dan senantiasa berpedoman pada Al-Qur'an dan sunnah.",
    ],
    populer: 66,
  },
];

/* ─────────────── KHUTBAH ─────────────── */

export const khutbah: Khutbah[] = [
  {
    slug: "taqwa-bekal-terbaik",
    judul: "Taqwa: Bekal Terbaik Menghadap Allah",
    tanggal: "14 November 2026",
    tema: "Taqwa",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/khotbah-01.svg",
    ringkasan:
      "Khutbah Jumat tentang takwa sebagai bekal terbaik yang harus dipersiapkan setiap muslim.",
    bagian: [
      {
        judul: "Khutbah Pertama",
        isi: [
          "اَلْحَمْدُ لِلَّهِ الَّذِي هَدَانَا لِلْإِسْلَامِ، وَأَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، أَمَّا بَعْدُ.",
          "Hadirin jamaah Jumat yang dirahmati Allah, marilah kita senantiasa meningkatkan ketakwaan kepada Allah dengan sebenar-benar takwa, yaitu menjalankan segala perintah-Nya dan menjauhi segala larangan-Nya.",
          "Taqwa adalah bekal terbaik yang dapat kita persiapkan untuk menghadap Allah kelak. Sebagaimana firman Allah, sebaik-baik bekal adalah takwa. Karena itu, berbekallah dengan takwa sebelum ajal menjemput.",
        ],
      },
      {
        judul: "Khutbah Kedua",
        isi: [
          "اَللَّهُمَّ اغْفِرْ لِلْمُسْلِمِينَ وَالْمُسْلِمَاتِ، وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ، الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ.",
          "Marilah kita menutup khutbah ini dengan memperbanyak istighfar dan berdoa agar senantiasa diberikan ketakwaan dan keistiqamahan dalam beribadah. Aamiin ya rabbal 'alamin.",
        ],
      },
    ],
    populer: 140,
  },
  {
    slug: "ukhuwah-islamiyah",
    judul: "Menjaga Ukhuwah Islamiyah di Tengah Perbedaan",
    tanggal: "7 November 2026",
    tema: "Ukhuwah",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/khotbah-02.svg",
    ringkasan:
      "Khutbah Jumat tentang pentingnya menjaga persaudaraan sesama muslim di tengah perbedaan.",
    bagian: [
      {
        judul: "Khutbah Pertama",
        isi: [
          "اَلْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.",
          "Sesungguhnya orang-orang beriman itu bersaudara. Ukhuwah Islamiyah adalah ikatan persaudaraan yang harus kita jaga, meskipun di tengah perbedaan pendapat dan pemahaman.",
          "Perbedaan adalah sunnatullah. Marilah kita jadikan perbedaan sebagai rahmat, bukan sumber perpecahan, demi tegaknya persatuan kaum muslimin.",
        ],
      },
      {
        judul: "Khutbah Kedua",
        isi: [
          "اَللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا، وَأَصْلِحْ ذَاتَ بَيْنِنَا، وَاهْدِنَا سُبُلَ السَّلَامِ.",
          "Semoga Allah senantiasa mempersatukan hati-hati kita dan menjauhkan kita dari perpecahan. Aamiin.",
        ],
      },
    ],
    populer: 92,
  },
  {
    slug: "kuntum-khaira-ummah",
    judul: "Kuntum Khaira Ummah: Menjadi Umat Terbaik",
    tanggal: "31 Oktober 2026",
    tema: "Amar Ma'ruf Nahi Munkar",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/khotbah-03.svg",
    ringkasan:
      "Khutbah Jumat tentang panggilan menjadi umat terbaik dengan menegakkan amar ma'ruf nahi munkar.",
    bagian: [
      {
        judul: "Khutbah Pertama",
        isi: [
          "اَلْحَمْدُ لِلَّهِ الَّذِي جَعَلَنَا مِنْ خَيْرِ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ، وَأَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.",
          "Allah berfirman bahwa umat ini adalah sebaik-baik umat yang dilahirkan untuk manusia, selama mereka menegakkan amar ma'ruf nahi munkar dan beriman kepada Allah.",
          "Predikat umat terbaik tidak otomatis melekat. Ia menuntut komitmen untuk menyeru kebaikan dan mencegah kemungkaran di tengah masyarakat.",
        ],
      },
      {
        judul: "Khutbah Kedua",
        isi: [
          "اَللَّهُمَّ اجْعَلْنَا مِنَ الَّذِينَ يَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ.",
          "Semoga Allah menjadikan kita termasuk hamba-hamba-Nya yang istiqamah dalam menegakkan amar ma'ruf nahi munkar. Aamiin.",
        ],
      },
    ],
    populer: 105,
  },
  {
    slug: "birrul-walidain",
    judul: "Berbakti kepada Kedua Orang Tua",
    tanggal: "24 Oktober 2026",
    tema: "Birrul Walidain",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/khotbah-06.svg",
    ringkasan:
      "Khutbah Jumat tentang keutamaan berbakti kepada kedua orang tua.",
    bagian: [
      {
        judul: "Khutbah Pertama",
        isi: [
          "اَلْحَمْدُ لِلَّهِ الَّذِي أَمَرَنَا بِبِرِّ الْوَالِدَيْنِ، وَأَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.",
          "Allah memerintahkan kita untuk berbakti kepada kedua orang tua setelah beribadah kepada-Nya. Ridha Allah terletak pada ridha orang tua.",
          "Berbakti bukan hanya saat mereka masih hidup, tetapi juga dengan mendoakan ketika mereka telah tiada.",
        ],
      },
      {
        judul: "Khutbah Kedua",
        isi: [
          "اَللَّهُمَّ اغْفِرْ لَنَا وَلِوَالِدَيْنَا وَارْحَمْهُمَا كَمَا رَبَّيَانَا صِغَارًا.",
          "Semoga Allah mengampuni dosa kita dan kedua orang tua kita, serta merahmati mereka sebagaimana mereka menyayangi kita di masa kecil. Aamiin.",
        ],
      },
    ],
    populer: 127,
  },
  {
    slug: "menjaga-lisan",
    judul: "Menjaga Lisan dari Perkataan Sia-sia",
    tanggal: "17 Oktober 2026",
    tema: "Akhlak",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/khotbah-05.svg",
    ringkasan:
      "Khutbah Jumat tentang pentingnya menjaga lisan dari perkataan yang tidak bermanfaat.",
    bagian: [
      {
        judul: "Khutbah Pertama",
        isi: [
          "اَلْحَمْدُ لِلَّهِ الَّذِي عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ، وَأَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.",
          "Lisan adalah salah satu nikmat terbesar sekaligus ujian. Barangsiapa beriman kepada Allah, hendaklah ia berkata baik atau diam.",
          "Banyak kerusakan dan permusuhan bermula dari lisan yang tidak terjaga. Karena itu, jagalah lisan dari ghibah, dusta, dan perkataan sia-sia.",
        ],
      },
      {
        judul: "Khutbah Kedua",
        isi: [
          "اَللَّهُمَّ اهْدِنَا لِأَحْسَنِ الْأَقْوَالِ وَالْأَعْمَالِ.",
          "Semoga Allah membimbing kita kepada perkataan dan perbuatan yang paling baik. Aamiin.",
        ],
      },
    ],
    populer: 102,
  },
  {
    slug: "syukur-kunci-nikmat",
    judul: "Syukur: Kunci Bertambahnya Nikmat",
    tanggal: "10 Oktober 2026",
    tema: "Syukur",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/khotbah-04.svg",
    ringkasan:
      "Khutbah Jumat tentang syukur sebagai kunci bertambahnya nikmat dari Allah.",
    bagian: [
      {
        judul: "Khutbah Pertama",
        isi: [
          "اَلْحَمْدُ لِلَّهِ الَّذِي أَسْبَغَ عَلَيْنَا نِعَمَهُ ظَاهِرَةً وَبَاطِنَةً، وَأَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.",
          "Allah menjanjikan, barangsiapa bersyukur maka akan ditambah nikmatnya. Syukur adalah kunci keberkahan dan ketenangan hati.",
          "Syukur diwujudkan dengan hati yang ridha, lisan yang memuji, dan anggota badan yang digunakan untuk ketaatan.",
        ],
      },
      {
        judul: "Khutbah Kedua",
        isi: [
          "اَللَّهُمَّ أَعِنَّا عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ.",
          "Ya Allah, bantulah kami untuk senantiasa mengingat-Mu, bersyukur kepada-Mu, dan beribadah dengan baik kepada-Mu. Aamiin.",
        ],
      },
    ],
    populer: 88,
  },
  {
    slug: "rezeki-halal-berkah",
    judul: "Rezeki yang Halal dan Berkah",
    tanggal: "3 Oktober 2026",
    tema: "Muamalah",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/khotbah-07.svg",
    ringkasan:
      "Khutbah Jumat tentang pentingnya mencari rezeki yang halal dan berkah.",
    bagian: [
      {
        judul: "Khutbah Pertama",
        isi: [
          "اَلْحَمْدُ لِلَّهِ الَّذِي أَحَلَّ لَنَا الطَّيِّبَاتِ وَحَرَّمَ عَلَيْنَا الْخَبَائِثَ، وَأَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.",
          "Islam memerintahkan umatnya mencari rezeki yang halal. Rezeki yang halal membawa keberkahan, ketenangan, dan keberkahan dalam keluarga.",
          "Hindarilah rezeki yang haram dan syubhat, karena ia akan menjadi penghalang terkabulnya doa.",
        ],
      },
      {
        judul: "Khutbah Kedua",
        isi: [
          "اَللَّهُمَّ بَارِكْ لَنَا فِي أَرْزَاقِنَا وَأَغْنِنَا بِفَضْلِكَ عَمَّنْ سِوَاكَ.",
          "Ya Allah, berkahilah rezeki kami dan cukupkanlah kami dengan karunia-Mu. Aamiin.",
        ],
      },
    ],
    populer: 73,
  },
];

/* ─────────────── MAJELIS ─────────────── */

export const majelis: Majelis[] = [
  {
    slug: "majelis-tarjih-tajdid",
    nama: "Majelis Tarjih dan Tajdid",
    singkatan: "Tarjih",
    deskripsi:
      "Membimbing pemahaman keagamaan umat melalui kajian, fatwa, dan pengembangan pemikiran Islam.",
    tugas: [
      "Melakukan kajian dan penetapan fatwa keagamaan",
      "Membimbing ibadah dan amaliah umat",
      "Mengembangkan pemikiran tajdid",
    ],
    program: [
      "Kajian dan halaqah tarjih",
      "Bimbingan ibadah dan hisab",
      "Pengembangan pemikiran Islam",
    ],
  },
  {
    slug: "majelis-tabligh-dakwah-khusus",
    nama: "Majelis Tabligh dan Dakwah Khusus",
    singkatan: "Tabligh",
    deskripsi:
      "Menggerakkan dakwah, pembinaan mubaligh, dan dakwah khusus untuk kelompok tertentu.",
    tugas: [
      "Membina para mubaligh dan dai",
      "Menyelenggarakan pengajian dan tabligh",
      "Menjangkau dakwah kelompok khusus",
    ],
    program: [
      "Pengajian dan tabligh akbar",
      "Pembinaan mubaligh dan dai",
      "Dakwah kelompok khusus",
    ],
  },
  {
    slug: "majelis-dikdasmen-pnf",
    nama: "Majelis Pendidikan Dikdasmen dan PNF",
    singkatan: "Dikdasmen & PNF",
    deskripsi:
      "Mengelola dan membina pendidikan dasar-menengah serta pendidikan non-formal.",
    tugas: [
      "Membina sekolah dan madrasah Muhammadiyah",
      "Mengembangkan PAUD dan pendidikan non-formal",
      "Meningkatkan mutu pendidikan dan tenaga pendidik",
    ],
    program: [
      "Pembinaan sekolah Muhammadiyah",
      "Pelatihan guru dan tenaga kependidikan",
      "Pengembangan kurikulum berkarakter Islam",
    ],
  },
  {
    slug: "majelis-pendidikan-kader",
    nama: "Majelis Pendidikan Kader dan Sumber Daya Insani",
    singkatan: "MPK-SDI",
    deskripsi:
      "Menyelenggarakan pendidikan kader dan pengembangan sumber daya insani persyarikatan.",
    tugas: [
      "Menyelenggarakan kaderisasi dan perkaderan",
      "Mengembangkan sumber daya insani",
      "Membina kader pimpinan persyarikatan",
    ],
    program: [
      "Baitul Arqam dan Darul Arqam",
      "Pelatihan kepemimpinan",
      "Pengembangan SDI amal usaha",
    ],
  },
  {
    slug: "majelis-kesehatan-umum",
    nama: "Majelis Pembinaan Kesehatan Umum",
    singkatan: "MPKU",
    deskripsi:
      "Membina pelayanan kesehatan dan menggerakkan pola hidup sehat di masyarakat.",
    tugas: [
      "Membina amal usaha kesehatan",
      "Menyelenggarakan pelayanan kesehatan masyarakat",
      "Menggerakkan dakwah kesehatan",
    ],
    program: [
      "Khitanan massal dan pemeriksaan kesehatan",
      "Edukasi dan gerakan hidup sehat",
      "Pembinaan klinik dan amal usaha kesehatan",
    ],
  },
  {
    slug: "majelis-ekonomi-bisnis-pariwisata",
    nama: "Majelis Ekonomi, Bisnis dan Pariwisata",
    singkatan: "MEBP",
    deskripsi:
      "Mengembangkan pemberdayaan ekonomi, bisnis, dan pariwisata umat.",
    tugas: [
      "Memberdayakan ekonomi umat",
      "Membina amal usaha dan BUMDes",
      "Mengembangkan pariwisata halal",
    ],
    program: [
      "Pelatihan kewirausahaan",
      "Penguatan amal usaha dan BUMDes",
      "Pengembangan wisata halal",
    ],
  },
  {
    slug: "majelis-pendayagunaan-wakaf",
    nama: "Majelis Pendayagunaan Wakaf",
    singkatan: "Wakaf",
    deskripsi:
      "Mengelola, mendata, dan mendayagunakan aset wakaf persyarikatan.",
    tugas: [
      "Mendata dan mensertifikasi aset wakaf",
      "Mendayagunakan wakaf secara produktif",
      "Menjaga dan mengamankan aset persyarikatan",
    ],
    program: [
      "Pendataan dan sertifikasi wakaf",
      "Pengembangan wakaf produktif",
      "Pengelolaan aset persyarikatan",
    ],
  },
  {
    slug: "majelis-pustaka-informasi",
    nama: "Majelis Pustaka dan Informasi",
    singkatan: "MPI",
    deskripsi:
      "Mengelola perpustakaan, dokumentasi, dan penyebaran informasi persyarikatan.",
    tugas: [
      "Mengelola perpustakaan dan taman baca",
      "Mendokumentasikan arsip persyarikatan",
      "Menyebarluaskan informasi dan literasi",
    ],
    program: [
      "Perpustakaan masjid dan taman baca",
      "Digitalisasi arsip dan dokumentasi",
      "Gerakan literasi umat",
    ],
  },
  {
    slug: "lazismu",
    nama: "Lembaga Amil Zakat, Infak dan Shadaqah",
    singkatan: "Lazismu",
    deskripsi:
      "Menghimpun dan menyalurkan zakat, infak, dan sedekah secara amanah dan profesional.",
    tugas: [
      "Menghimpun zakat, infak, dan sedekah",
      "Menyalurkan dana secara tepat sasaran",
      "Melaporkan pengelolaan dana secara transparan",
    ],
    program: [
      "Penghimpunan ZIS rutin",
      "Penyaluran beasiswa dan santunan",
      "Pemberdayaan ekonomi mustahik",
    ],
  },
  {
    slug: "lembaga-seni-budaya",
    nama: "Lembaga Seni Budaya",
    singkatan: "LSB",
    deskripsi:
      "Mengembangkan seni budaya Islami sebagai sarana dakwah kultural.",
    tugas: [
      "Membina seni dan budaya Islami",
      "Melestarikan budaya lokal",
      "Menyebarkan syiar melalui seni",
    ],
    program: [
      "Pelatihan seni Islami",
      "Festival dan pentas budaya",
      "Dakwah kultural",
    ],
  },
  {
    slug: "lembaga-pengembangan-olahraga",
    nama: "Lembaga Pengembangan Olahraga",
    singkatan: "LPO",
    deskripsi:
      "Mengembangkan olahraga sebagai sarana kesehatan dan dakwah persyarikatan.",
    tugas: [
      "Membina kegiatan olahraga warga",
      "Menyelenggarakan even olahraga",
      "Mengintegrasikan olahraga dan dakwah",
    ],
    program: [
      "Turnamen dan even olahraga",
      "Senam sehat dan gerak bersama",
      "Pembinaan atlet persyarikatan",
    ],
  },
  {
    slug: "lembaga-haji-umrah",
    nama: "Lembaga Pembinaan Jamaah Haji dan Umrah",
    singkatan: "Haji & Umrah",
    deskripsi:
      "Membina dan melayani jamaah haji dan umrah secara profesional.",
    tugas: [
      "Membina dan membimbing jamaah",
      "Melayani pendaftaran haji dan umrah",
      "Menyelenggarakan bimbingan manasik",
    ],
    program: [
      "Bimbingan manasik haji dan umrah",
      "Pendampingan jamaah",
      "Pelayanan administrasi jamaah",
    ],
  },
  {
    slug: "lembaga-pengembangan-cabang-ranting",
    nama: "Lembaga Pengembangan dan Pemberdayaan Cabang dan Ranting",
    singkatan: "LPCR",
    deskripsi:
      "Memperkuat dan memberdayakan cabang dan ranting Muhammadiyah.",
    tugas: [
      "Membina dan memberdayakan ranting",
      "Melakukan pendataan ranting dan jamaah",
      "Memperkuat konsolidasi organisasi",
    ],
    program: [
      "Pembinaan ranting",
      "Pendataan ranting dan jamaah",
      "Penguatan gerakan jamaah",
    ],
  },
  {
    slug: "lembaga-dana-kerukunan",
    nama: "Lembaga Dana Kerukunan Warga Muhammadiyah",
    singkatan: "LDKWM",
    deskripsi:
      "Mengelola dana kerukunan untuk kesejahteraan warga persyarikatan.",
    tugas: [
      "Menghimpun dana kerukunan warga",
      "Menyalurkan santunan dan bantuan",
      "Menjaga kesejahteraan warga persyarikatan",
    ],
    program: [
      "Iuran dan penghimpunan dana kerukunan",
      "Santunan dan bantuan warga",
      "Program kesejahteraan keluarga",
    ],
  },
  {
    slug: "lembaga-resiliensi-bencana",
    nama: "Lembaga Resiliensi Bencana",
    singkatan: "LRB",
    deskripsi:
      "Tanggap bencana dan memperkuat ketangguhan masyarakat terhadap bencana.",
    tugas: [
      "Menanggulangi bencana dan kedaruratan",
      "Mengedukasi kesiapsiagaan bencana",
      "Membina relawan kebencanaan",
    ],
    program: [
      "Tanggap darurat bencana",
      "Pelatihan relawan dan kesiapsiagaan",
      "Pemulihan dan pendampingan pasca bencana",
    ],
  },
];

/* ─────────────── PRM (RANTING) ─────────────── */

export const prm: Prm[] = [
  {
    slug: "prm-birit",
    nama: "PRM Birit",
    alamat: "Desa Birit, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Birit.",
  },
  {
    slug: "prm-brangkal",
    nama: "PRM Brangkal",
    alamat: "Desa Brangkal, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Brangkal.",
  },
  {
    slug: "prm-canan",
    nama: "PRM Canan",
    alamat: "Desa Canan, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Canan.",
  },
  {
    slug: "prm-dengkeng",
    nama: "PRM Dengkeng",
    alamat: "Desa Dengkeng, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Dengkeng.",
  },
  {
    slug: "prm-gadungan",
    nama: "PRM Gadungan",
    alamat: "Desa Gadungan, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Gadungan.",
  },
  {
    slug: "prm-jiwowetan",
    nama: "PRM Jiwowetan",
    alamat: "Desa Jiwowetan, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Jiwowetan.",
  },
  {
    slug: "prm-kadibolo",
    nama: "PRM Kadibolo",
    alamat: "Desa Kadibolo, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Kadibolo.",
  },
  {
    slug: "prm-kadilanggon",
    nama: "PRM Kadilanggon",
    alamat: "Desa Kadilanggon, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Kadilanggon.",
  },
  {
    slug: "prm-kaligayam",
    nama: "PRM Kaligayam",
    alamat: "Desa Kaligayam, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Kaligayam.",
  },
  {
    slug: "prm-kalitengah",
    nama: "PRM Kalitengah",
    alamat: "Desa Kalitengah, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Kalitengah.",
  },
  {
    slug: "prm-melikan",
    nama: "PRM Melikan",
    alamat: "Desa Melikan, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Melikan.",
  },
  {
    slug: "prm-pacing",
    nama: "PRM Pacing",
    alamat: "Desa Pacing, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Pacing.",
  },
  {
    slug: "prm-pandes",
    nama: "PRM Pandes",
    alamat: "Desa Pandes, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Pandes.",
  },
  {
    slug: "prm-pasung",
    nama: "PRM Pasung",
    alamat: "Desa Pasung, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Pasung.",
  },
  {
    slug: "prm-pesu",
    nama: "PRM Pesu",
    alamat: "Desa Pesu, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Pesu.",
  },
  {
    slug: "prm-sembung",
    nama: "PRM Sembung",
    alamat: "Desa Sembung, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Sembung.",
  },
  {
    slug: "prm-sukorejo",
    nama: "PRM Sukorejo",
    alamat: "Desa Sukorejo, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Sukorejo.",
  },
  {
    slug: "prm-tanjungan",
    nama: "PRM Tanjungan",
    alamat: "Desa Tanjungan, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Tanjungan.",
  },
  {
    slug: "prm-trotok",
    nama: "PRM Trotok",
    alamat: "Desa Trotok, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Trotok.",
  },
  {
    slug: "prm-pakahan",
    nama: "PRM Pakahan",
    alamat: "Desa Pakahan, Kecamatan Wedi, Klaten",
    ketua: "—",
    deskripsi:
      "Ranting Muhammadiyah yang menaungi warga dan simpatisan Muhammadiyah di Desa Pakahan.",
  },
];

/* ─────────────── ORTOM ─────────────── */

export const ortom: Ortom[] = [
  {
    slug: "aisyyah",
    nama: "Aisyiyah",
    singkatan: "Aisyiyah",
    deskripsi:
      "Gerakan perempuan Muhammadiyah yang bergerak di bidang keagamaan, pendidikan, kesehatan, dan pemberdayaan perempuan.",
    logo: "/logo/ortom/aisyyah.svg",
  },
  {
    slug: "pemuda-muhammadiyah",
    nama: "Pemuda Muhammadiyah",
    singkatan: "PM",
    deskripsi:
      "Organisasi kader pemuda Muhammadiyah yang menggerakkan dakwah di kalangan pemuda.",
    logo: "/logo/ortom/pemuda-muhammadiyah.svg",
  },
  {
    slug: "nasyiatul-aisyyah",
    nama: "Nasyiatul Aisyiyah",
    singkatan: "NA",
    deskripsi:
      "Organisasi putri Muhammadiyah yang membina remaja dan pemudi Islam.",
    logo: "/logo/ortom/nasyiatul-aisyyah.svg",
  },
  {
    slug: "ipm",
    nama: "Ikatan Pelajar Muhammadiyah",
    singkatan: "IPM",
    deskripsi:
      "Organisasi pelajar Muhammadiyah yang membina kader di kalangan pelajar.",
    logo: "/logo/ortom/ipm.svg",
  },
  {
    slug: "tapak-suci",
    nama: "Tapak Suci Putera Muhammadiyah",
    singkatan: "Tapak Suci",
    deskripsi:
      "Perguruan seni bela diri pencak silat yang menjadi bagian dari persyarikatan.",
    logo: "/logo/ortom/tapak-suci.svg",
  },
  {
    slug: "hizbul-wathan",
    nama: "Hizbul Wathan",
    singkatan: "HW",
    deskripsi:
      "Gerakan kepanduan Muhammadiyah yang mendidik karakter dan kepemimpinan.",
    logo: "/logo/ortom/hizbul-wathan.svg",
  },
];

/* ─────────────── HELPER ─────────────── */

export function getPost(list: Post[], slug: string) {
  return list.find((p) => p.slug === slug);
}

export function getKhutbah(slug: string) {
  return khutbah.find((k) => k.slug === slug);
}

export function getMajelis(slug: string) {
  return majelis.find((m) => m.slug === slug);
}

export function getPrm(slug: string) {
  return prm.find((p) => p.slug === slug);
}

export function getOrtom(slug: string) {
  return ortom.find((o) => o.slug === slug);
}
